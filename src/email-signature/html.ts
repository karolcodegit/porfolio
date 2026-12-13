export type SignatureLocale = "pl" | "en";
export type SignatureTheme = "auto" | "light" | "dark";

const SITE = "https://karolznojkiewicz.pl";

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
  linkLight: "#1a1c21",
  linkDark: "#e8d6b4",
  ruleLight: "#e4ddd0",
  ruleDark: "#3a414d",
  bar: "#d4a574",
};

function palette(theme: SignatureTheme) {
  if (theme === "dark") {
    return {
      name: color.nameDark,
      meta: color.metaDark,
      link: color.linkDark,
      rule: color.ruleDark,
    };
  }
  return {
    name: color.nameLight,
    meta: color.metaLight,
    link: color.linkLight,
    rule: color.ruleLight,
  };
}

function asset(path: string, baseUrl: string) {
  return `${baseUrl}${path}`;
}

function logoCell(theme: SignatureTheme, baseUrl: string) {
  const black = asset("/brand/email/kz-mark-dark.png", baseUrl);
  const white = asset("/brand/email/kz-mark-light.png", baseUrl);
  const img = (src: string, className: string, hidden: boolean) =>
    `<img class="${className}" src="${src}" width="16" height="16" alt="" style="display:${hidden ? "none" : "block"};width:16px;height:16px;border:0;">`;

  if (theme === "dark") {
    return img(white, "kz-sig-logo kz-sig-logo-on-dark", false);
  }
  if (theme === "light") {
    return img(black, "kz-sig-logo kz-sig-logo-on-light", false);
  }
  return `${img(black, "kz-sig-logo kz-sig-logo-on-light", false)}${img(white, "kz-sig-logo kz-sig-logo-on-dark", true)}`;
}

function portraitCell(theme: SignatureTheme, baseUrl: string, alt: string) {
  const cutout = asset("/brand/email/portrait-cutout.png", baseUrl);
  const mso = asset("/brand/email/portrait-cutout-mso.png", baseUrl);
  const imgStyle =
    "display:block;width:92px;height:114px;border:0;outline:none;text-decoration:none;background-color:transparent;";
  if (theme !== "auto") {
    return `<img src="${cutout}" width="92" height="114" alt="${alt}" style="${imgStyle}">`;
  }
  return `<!--[if mso]><img src="${mso}" width="92" height="114" alt="${alt}" style="display:block;width:92px;height:114px;border:0;"><![endif]-->
      <!--[if !mso]><!--><img src="${cutout}" width="92" height="114" alt="${alt}" style="${imgStyle}"><!--<![endif]-->`;
}

/**
 * Table-based signature for Gmail, Apple Mail, Outlook, and mobile.
 * `auto` uses light inline colors plus dark-mode overrides (copy-paste).
 * `light` / `dark` bake a single theme (preview cards).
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

  const darkCss =
    theme === "auto"
      ? `<style type="text/css">
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) {
  .kz-sig-name { color: ${color.nameDark} !important; }
  .kz-sig-meta, .kz-sig-meta a { color: ${color.metaDark} !important; }
  .kz-sig-link { color: ${color.linkDark} !important; }
  .kz-sig-rule { border-color: ${color.ruleDark} !important; }
  .kz-sig-bar { background-color: ${color.bar} !important; }
  .kz-sig-logo-on-light { display: none !important; max-height: 0 !important; overflow: hidden !important; }
  .kz-sig-logo-on-dark { display: block !important; max-height: none !important; }
}
[data-ogsc] .kz-sig-name, [data-ogsb] .kz-sig-name { color: ${color.nameDark} !important; }
[data-ogsc] .kz-sig-meta, [data-ogsb] .kz-sig-meta,
[data-ogsc] .kz-sig-meta a, [data-ogsb] .kz-sig-meta a { color: ${color.metaDark} !important; }
[data-ogsc] .kz-sig-link, [data-ogsb] .kz-sig-link { color: ${color.linkDark} !important; }
[data-ogsc] .kz-sig-rule, [data-ogsb] .kz-sig-rule { border-color: ${color.ruleDark} !important; }
[data-ogsc] .kz-sig-logo-on-light, [data-ogsb] .kz-sig-logo-on-light { display: none !important; }
[data-ogsc] .kz-sig-logo-on-dark, [data-ogsb] .kz-sig-logo-on-dark { display: block !important; }
</style>`
      : "";

  return `${darkCss}<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="kz-sig" style="border-collapse:collapse;border-spacing:0;margin:0;padding:0;font-family:${font};color-scheme:light dark;">
  <tr>
    <td valign="middle" style="padding:0 14px 0 0;">
      ${portraitCell(theme, baseUrl, t.portraitAlt)}
    </td>
    <td class="kz-sig-bar" width="2" valign="middle" style="width:2px;padding:8px 0;font-size:0;line-height:0;">
      <div style="width:2px;height:88px;background-color:${color.bar};font-size:0;line-height:0;">&nbsp;</div>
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
                  <span class="kz-sig-name" style="font-family:${font};font-size:16px;line-height:20px;font-weight:700;letter-spacing:0.02em;color:${p.name};">${t.name}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="kz-sig-role" style="padding:0 0 9px 0;font-family:${font};font-size:12px;line-height:16px;font-weight:500;letter-spacing:0.06em;color:${color.role};">${t.role}</td>
        </tr>
        <tr>
          <td class="kz-sig-rule" height="1" style="height:1px;line-height:1px;font-size:0;border-top:1px solid ${p.rule};">&nbsp;</td>
        </tr>
        <tr>
          <td height="8" style="height:8px;line-height:8px;font-size:0;">&nbsp;</td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;color:${p.meta};">
            <a class="kz-sig-link" href="mailto:${email}" style="color:${p.link};text-decoration:none;">${email}</a>
          </td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;color:${p.meta};">
            <a class="kz-sig-link" href="${phoneHref}" style="color:${p.link};text-decoration:none;">${phone}</a>
          </td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="font-family:${font};font-size:12px;line-height:18px;color:${p.meta};">${t.locations}</td>
        </tr>
        <tr>
          <td class="kz-sig-meta" style="padding:2px 0 0 0;font-family:${font};font-size:12px;line-height:18px;">
            <a class="kz-sig-link" href="${siteHref}" style="color:${color.role};text-decoration:none;">${siteLabel}</a>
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
