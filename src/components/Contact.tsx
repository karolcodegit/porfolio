import { FormEvent } from "react";
import type { Content } from "../content";

type Props = {
  content: Content;
};

export function Contact({ content }: Props) {
  const t = content.contact;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(t.mailSubject(name));
    const body = encodeURIComponent(t.mailBody(message, email));
    window.location.href = `mailto:${t.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-aurora" aria-hidden="true" />
      <div className="shell contact-shell">
        <h2 className="contact-statement">{t.statement}</h2>

        <div className="contact-glass">
          <div className="contact-data">
            <p>{t.lead}</p>
            <div className="contact-links">
              <a href={`mailto:${t.email}`}>{t.email}</a>
              <a href={t.phoneHref}>{t.phone}</a>
              <p>{t.locations}</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <label htmlFor="contact-name">
              <span>{t.nameLabel}</span>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder={t.namePlaceholder}
              />
            </label>
            <label htmlFor="contact-email">
              <span>{t.emailLabel}</span>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={t.emailPlaceholder}
              />
            </label>
            <label htmlFor="contact-message">
              <span>{t.messageLabel}</span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder={t.messagePlaceholder}
              />
            </label>
            <button className="button-primary" type="submit">
              {t.submit}
            </button>
          </form>
        </div>

        <footer className="site-footer">
          <a className="monogram" href="#start">
            KZ<span>.</span>
          </a>
          <p>{content.footer.rights}</p>
          <a href="#start">{content.footer.top}</a>
        </footer>
      </div>
    </section>
  );
}
