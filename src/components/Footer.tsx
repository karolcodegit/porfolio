import type { Content } from "../content";

type Props = {
  content: Content;
};

export function Footer({ content }: Props) {
  const t = content.footer;

  return (
    <footer className="site-footer site-footer--standalone">
      <a className="monogram" href="#start" aria-label={content.nav.homeAria}>
        <img src="/brand/kz-horizontal.svg" alt="" aria-hidden="true" />
      </a>
      <p>{t.rights}</p>
      <a href="#start">{t.top}</a>
    </footer>
  );
}
