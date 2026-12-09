import type { Content } from "../content";

type Props = {
  content: Content;
};

/** A short, readable introduction that stays visible on direct navigation. */
export function About({ content }: Props) {
  const t = content.about;

  return (
    <section className="scene scene-about" id="about">
      <div className="about-stage">
        <p className="about-kicker">{t.anchor}</p>
        <h2 className="about-headline">{t.headline}</h2>
        {t.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="about-body">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
