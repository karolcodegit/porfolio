/**
 * Headless scroll audit: hero → thoughts → quote → memories overlap checks.
 * Run: node scripts/scroll-overlap-audit.mjs
 */
import { chromium } from "playwright";

const URL = process.env.AUDIT_URL || "http://127.0.0.1:5173/";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1800);

const docH = await page.evaluate(() => document.documentElement.scrollHeight);
const winH = await page.evaluate(() => window.innerHeight);
console.log(`docH=${docH} winH=${winH} range=${docH - winH}`);

const samples = [];
const steps = 60;
for (let i = 0; i <= steps; i++) {
  const y = ((docH - winH) * i) / steps;
  await page.evaluate((yy) => {
    if (window.lenis?.scrollTo) {
      window.lenis.scrollTo(yy, { immediate: true, force: true });
    } else {
      window.scrollTo(0, yy);
    }
  }, y);
  await page.waitForTimeout(90);
  const snap = await page.evaluate(() => {
    const opacity = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const s = getComputedStyle(el);
      if (s.display === "none" || s.visibility === "hidden") return 0;
      const r = el.getBoundingClientRect();
      const inView = r.bottom > 40 && r.top < window.innerHeight - 40;
      if (!inView) return 0;
      return parseFloat(s.opacity) || 0;
    };
    const thoughts = [...document.querySelectorAll("[data-thought]")].map((el) => {
      const r = el.getBoundingClientRect();
      const inView = r.bottom > 40 && r.top < window.innerHeight - 40;
      const o = parseFloat(getComputedStyle(el).opacity) || 0;
      return {
        o: inView ? o : 0,
        t: (el.textContent || "").trim().slice(0, 40),
      };
    });
    const quoteEl = document.querySelector(".living-quote");
    let quote = { o: 0, t: "", inView: false };
    if (quoteEl) {
      const r = quoteEl.getBoundingClientRect();
      const inView = r.bottom > 40 && r.top < window.innerHeight - 40;
      quote = {
        o: inView ? parseFloat(getComputedStyle(quoteEl).opacity) || 0 : 0,
        t: (quoteEl.textContent || "").trim().slice(0, 48),
        inView,
      };
    }
    let mem = { o: 0, t: "" };
    for (const el of document.querySelectorAll(".memory-title")) {
      const r = el.getBoundingClientRect();
      const inView = r.bottom > 40 && r.top < window.innerHeight - 40;
      const o = parseFloat(getComputedStyle(el).opacity) || 0;
      if (inView && o > 0.15) {
        mem = { o, t: (el.textContent || "").trim().slice(0, 40) };
        break;
      }
    }
    return {
      y: window.scrollY,
      name: opacity(".hero-name"),
      greeting: opacity(".hero-greeting"),
      strips: opacity(".hero-strips"),
      thoughtsVisible: thoughts.filter((t) => t.o > 0.2),
      quote,
      mem,
    };
  });
  samples.push(snap);
}

const issues = [];

for (const s of samples) {
  const nameOn = (s.name ?? 0) > 0.12;
  const greetOn = (s.greeting ?? 0) > 0.12;
  const stripsOn = (s.strips ?? 0) > 0.12;
  if ((nameOn || greetOn) && stripsOn) {
    issues.push({
      type: "name/greeting ∩ strips",
      y: Math.round(s.y),
      name: s.name,
      greeting: s.greeting,
      strips: s.strips,
    });
  }
  if (s.thoughtsVisible.length > 1) {
    issues.push({
      type: "multiple thoughts visible",
      y: Math.round(s.y),
      thoughts: s.thoughtsVisible,
    });
  }
  if ((s.quote?.o ?? 0) > 0.25 && (s.mem?.o ?? 0) > 0.25) {
    issues.push({
      type: "quote ∩ memory",
      y: Math.round(s.y),
      quote: s.quote,
      mem: s.mem,
    });
  }
}

const namePeakLast = [...samples].reverse().find((s) => (s.name ?? 0) > 0.5);
const stripsFirst = samples.find((s) => (s.strips ?? 0) > 0.5);
const nameGone = samples.find(
  (s) =>
    (s.name ?? 0) < 0.05 &&
    (s.greeting ?? 0) < 0.05 &&
    s.y > (namePeakLast?.y ?? 0),
);

console.log("\n--- Hero identity → strips handoff ---");
console.log("last name>0.5 @", namePeakLast ? Math.round(namePeakLast.y) : null, {
  name: namePeakLast?.name,
  greeting: namePeakLast?.greeting,
  strips: namePeakLast?.strips,
});
console.log("identity cleared @", nameGone ? Math.round(nameGone.y) : null, {
  name: nameGone?.name,
  greeting: nameGone?.greeting,
  strips: nameGone?.strips,
});
console.log("first strips>0.5 @", stripsFirst ? Math.round(stripsFirst.y) : null, {
  name: stripsFirst?.name,
  greeting: stripsFirst?.greeting,
  strips: stripsFirst?.strips,
});
if (nameGone && stripsFirst && nameGone.y <= stripsFirst.y) {
  console.log("OK: identity clears before strips");
} else if (stripsFirst && ((stripsFirst.name ?? 0) > 0.12 || (stripsFirst.greeting ?? 0) > 0.12)) {
  issues.push({ type: "strips while identity on", ...stripsFirst });
}

const thoughtHits = samples.filter((s) => s.thoughtsVisible.length === 1);
const quoteHits = samples.filter((s) => (s.quote?.o ?? 0) > 0.4);
const memHits = samples.filter((s) => (s.mem?.o ?? 0) > 0.4);

console.log("\n--- Story coverage ---");
console.log("single-thought samples:", thoughtHits.length);
console.log(
  "unique thoughts:",
  [...new Set(thoughtHits.map((s) => s.thoughtsVisible[0]?.t))],
);
console.log(
  "unique quotes:",
  [...new Set(quoteHits.map((s) => s.quote?.t))],
);
console.log(
  "unique memories:",
  [...new Set(memHits.map((s) => s.mem?.t))],
);

console.log("\n--- Issues ---");
if (!issues.length) console.log("none");
else console.log(JSON.stringify(issues, null, 2));

await browser.close();
process.exit(issues.length ? 1 : 0);
