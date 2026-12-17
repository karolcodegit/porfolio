export type SignatureLocale = "pl" | "en";
export type SignatureTheme = "auto" | "light" | "dark";

const SITE = "https://karolznojkiewicz.pl";

/** Compact display size of the 233×290 cut-out — first, finer version. */
const PORTRAIT_W = 92;
const PORTRAIT_H = 114;
const LOGO = 16;
const BAR_H = 88;

const copy = {
  pl: {
    name: "Karol Znojkiewicz",
    role: "Systemy · automatyzacja · AI",
    locations: "Poznań & Almere",
    portraitAlt: "Karol Znojkiewicz",
  },
  en: {
    name: "Karol Znojkiewicz",
    role: "Systems · automation · AI",
    locations: "Poznań & Almere",
    portraitAlt: "Karol Znojkiewicz",
  },
} as const;

const email = "kontakt@karolznojkiewicz.pl";
const phone = "+48 534 814 344";
const phoneHref = "tel:+48534814344";

const color = {
  nameLight: "#1a1c21",
  nameDark: "#f3efe7",
  role: "#d4a574",
  metaLight: "#5c6573",
  metaDark: "#9aa3b2",
  ruleLight: "#e4ddd0",
  ruleDark: "#3a414d",
  bar: "#d4a574",
};

function palette(theme: SignatureTheme) {
  if (theme === "dark") {
    return {
      name: color.nameDark,
      meta: color.metaDark,
      rule: color.ruleDark,
    };
  }
  return {
    name: color.nameLight,
    meta: color.metaLight,
    rule: color.ruleLight,
  };
}

function asset(path: string, baseUrl: string) {
  return `${baseUrl}${path}`;
}

function styledLink(href: string, label: string, hex: string, className: string) {
  const linkStyle = `color:${hex};text-decoration:none;border:0;outline:none;font-weight:400;`;
  const spanStyle = `color:${hex};text-decoration:none;font-weight:400;font-family:Avenir Next, Segoe UI, Helvetica Neue, Arial, sans-serif;font-size:12px;line-height:18px;`;
  return `<a class="${className}" href="${href}" style="${linkStyle}"><span style="${spanStyle}">${label}</span></a>`;
}

function logoCell(theme: SignatureTheme, baseUrl: string) {
  const black = asset("/brand/email/kz-mark-dark.png", baseUrl);
  const white = asset("/brand/email/kz-mark-light.png", baseUrl);
  const img = (src: string, className: string, visible: boolean) =>
    `<img class="${className}" src="${src}" width="${LOGO}" height="${LOGO}" alt="" border="0" style="display:${visible ? "block" : "none"};width:${LOGO}px;height:${LOGO}px;border:0;-ms-interpolation-mode:bicubic;">`;

  if (theme === "dark") {
    return img(white, "kz-sig-logo kz-sig-logo-on-dark", true);
  }
  if (theme === "light") {
    return img(black, "kz-sig-logo kz-sig-logo-on-light", true);
  }
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr>
                <td class="kz-sig-logo-on-light" valign="middle">${img(black, "kz-sig-logo kz-sig-logo-on-light", true)}</td>
                <td class="kz-sig-logo-on-dark" valign="middle" style="display:none;font-size:0;line-height:0;max-width:0;overflow:hidden;">${img(white, "kz-sig-logo kz-sig-logo-on-dark", true)}</td>
              </tr></table>`;
}

function portraitCell(baseUrl: string, alt: string) {
  const cutout = asset("/brand/email/portrait-cutout.png", baseUrl);
  return `<img src="${cutout}" width="${PORTRAIT_W}" height="${PORTRAIT_H}" alt="${alt}" border="0" style="display:block;width:${PORTRAIT_W}px;height:${PORTRAIT_H}px;border:0;outline:none;text-decoration:none;background-color:transparent;-ms-interpolation-mode:bicubic;">`;
}

/**
 * First, finer layout: compact type, gold role, muted contacts, no underlines.
 * No [if mso] wrappers — Outlook iOS hides those. Links wrap a span so Outlook
 * cannot force Aptos + underline onto the visible text.
 */
export function buildEmailSignatureHtml(
  locale: SignatureLocale,
  options: { theme?: SignatureTheme; baseUrl?: string } = {},
) {
  const theme = options.theme ?? "auto";
  const baseUrl = options.baseUrl ?? SITE;
  const t = copy[locale];
  const p = palette(theme);
  const font = "Avenir Next, Segoe UI, Helvetica Neue, Arial, sans-serif";
  const siteHref = locale === "en" ? `${SITE}/en` : SITE;
  const siteLabel = "karolznojkiewicz.pl";
  const bar = asset("/brand/email/accent-bar.png", baseUrl);

  const darkCss =
    theme === "auto"
      ? `<style type="text/css">
:root { color-scheme: light dark; }
.kz-sig a, .kz-sig a:link, .kz-sig a:visited, .kz-sig a:hover, .kz-sig a:active {
  text-decoration: none !important;
  border-bottom: 0 !important;
}
@media (prefers-color-scheme: dark) {
  .kz-sig-name { color: ${color.nameDark} !important; }
  .kz-sig-meta, .kz-sig-meta a, .kz-sig-meta span { color: ${color.metaDark} !important; }
  .kz-sig-link, .kz-sig-link span { color: ${color.metaDark} !important; }
  .kz-sig-site, .kz-sig-site span { color: ${color.role} !important; }
  .kz-sig-rule { border-color: ${color.ruleDark} !important; }
  .kz-sig-logo-on-light { display: none !important; max-width: 0 !important; overflow: hidden !important; }
  .kz-sig-logo-on-dark { display: table-cell !important; max-width: none !important; overflow: visible !important; }
  .kz-sig-logo-on-dark img { display: block !important; }
}
[data-ogsc] .kz-sig-name, [data-ogsb] .kz-sig-name { color: ${color.nameDark} !important; }
[data-ogsc] .kz-sig-meta, [data-ogsb] .kz-sig-meta,
[data-ogsc] .kz-sig-meta a, [data-ogsb] .kz-sig-meta a,
[data-ogsc] .kz-sig-meta span, [data-ogsb] .kz-sig-meta span { color: ${color.metaDark} !important; }
[data-ogsc] .kz-sig-site, [data-ogsb] .kz-sig-site,
[data-ogsc] .kz-sig-site span, [data-ogsb] .kz-sig-site span { color: ${color.role} !important; }
[data-ogsc] .kz-sig-rule, [data-ogsb] .kz-sig-rule { border-color: ${color.ruleDark} !important; }
[data-ogsc] .kz-sig-logo-on-light, [data-ogsb] .kz-sig-logo-on-light { display: none !important; }
[data-ogsc] .kz-sig-logo-on-dark, [data-ogsb] .kz-sig-logo-on-dark { display: table-cell !important; }
</style>`
      : "";

  return `${darkCss}<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="kz-sig" style="border-collapse:collapse;border-spacing:0;margin:0;padding:0;font-family:${font};">
  <tr>
    <td valign="middle" style="padding:0 14px 0 0;">
      ${portraitCell(baseUrl, t.portraitAlt)}
    </td>
    <td valign="middle" width="2" style="width:2px;padding:6px 0;background-color:${color.bar};font-size:0;line-height:0;">
      <img src="${bar}" width="2" height="${BAR_H}" alt="" border="0" style="display:block;width:2px;height:${BAR_H}px;border:0;">
    </td>
    <td valign="middle" style="padding:2px 0 2px 16px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:0 0 3px 0;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              <tr>
                <td valign="middle" style="padding:0 8px 0 0;">
                  ${logoCell(theme, baseUrl)}
                </td>
                <td valign="middle">
                  <span class="kz-sig-name" style="font-family:${font};font-size:16px;line-height:20px;font-weight:700;letter-spacing:0.02em;color:${p.name};white-space:nowrap;">${t.name}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="kz-sig-role" style="padding:0 0 8px 0;font-family:${font};font-size:12px;line-height:16px;font-weight:500;letter-spacing:0.06em;color:${color.role};">${t.role}</td>
        </tr>
        <tr>
          <td class="kz-sig-rule" height="1" style="height:1px;line-height:1px;font-size:0;border-top:1px solid ${p.rule};">&nbsp;</td>
        </tr>
        <tr>
          <td height="8" style="height:8px;line-height:8px;font-size:0;">&nbsp;</td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;font-weight:400;color:${p.meta};">
            ${styledLink(`mailto:${email}`, email, p.meta, "kz-sig-link")}
          </td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;font-weight:400;color:${p.meta};">
            ${styledLink(phoneHref, phone, p.meta, "kz-sig-link")}
          </td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;font-weight:400;color:${p.meta};">${t.locations}</td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="padding:2px 0 0 0;font-family:${font};font-size:12px;line-height:18px;font-weight:400;">
            ${styledLink(siteHref, siteLabel, color.role, "kz-sig-link kz-sig-site")}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

export const signaturePlainText = {
  pl: `Karol Znojkiewicz
Systemy · automatyzacja · AI
${email}
${phone} · Poznań & Almere
${SITE}`,
  en: `Karol Znojkiewicz
Systems · automation · AI
${email}
${phone} · Poznań & Almere
${SITE}/en`,
} as const;
