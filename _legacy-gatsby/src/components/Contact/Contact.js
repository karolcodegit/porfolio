import React, { useEffect, useState } from "react";
import { SITE } from "../../content";
import { useInViewOnce } from "../../hooks/useInViewOnce";

export default function Contact({ content }) {
  const { contact } = content;
  const f = contact.form;
  const [ref, inView] = useInViewOnce();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (inView && ref.current) ref.current.classList.add("is-visible");
  }, [inView, ref]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) throw new Error("send failed");
      setStatus("success");
      setFeedback(f.success);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(f.error);
    }
  };

  const fieldClass =
    "mt-1.5 w-full rounded-sm border border-line bg-surface px-3 py-2.5 text-ink outline-none transition focus:border-accent focus:ring-1 focus:ring-accent";

  return (
    <section
      id="kontakt"
      className="section-pad border-t border-line/60"
      aria-labelledby="contact-title"
    >
      <div ref={ref} className="container-site reveal-on-scroll">
        <h2
          id="contact-title"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          {contact.title}
        </h2>
        <p className="mt-3 max-w-prose text-ink-muted">{contact.lead}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <dl className="space-y-6 text-sm sm:text-base">
            <div>
              <dt className="text-ink-muted">{contact.emailLabel}</dt>
              <dd className="mt-1">
                <a
                  href={SITE.emailHref}
                  className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">{contact.phoneLabel}</dt>
              <dd className="mt-1">
                <a
                  href={SITE.phoneHref}
                  className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
                >
                  {SITE.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">{contact.locationLabel}</dt>
              <dd className="mt-1 font-medium text-ink">{contact.locations}</dd>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE.emailHref}
                className="inline-flex rounded-sm border border-line px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"
              >
                {f.mailtoFallback}
              </a>
              <a
                href={SITE.phoneHref}
                className="inline-flex rounded-sm border border-line px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"
              >
                {f.callFallback}
              </a>
            </div>
          </dl>

          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="contact-name" className="block text-sm text-ink-muted">
                {f.name}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm text-ink-muted">
                {f.email}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm text-ink-muted">
                {f.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={fieldClass}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:bg-ink disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? f.sending : f.submit}
            </button>
            {feedback && (
              <p
                role="status"
                className={`text-sm ${
                  status === "success" ? "text-accent" : "text-red-800"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
