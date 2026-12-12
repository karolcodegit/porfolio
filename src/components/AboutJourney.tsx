import type { Content } from "../content";

type Props = {
  scenes: Content["about"]["scenes"];
  label: string;
  reduced?: boolean;
};

/** A single process diagram: scattered inputs → connected system → calmer output. */
export function AboutJourney({ scenes, label, reduced }: Props) {
  const centers = [140, 380, 620];

  return (
    <figure className={`about-journey-visual${reduced ? " is-static" : ""}`} data-about-visual>
      <svg className="about-journey-svg" viewBox="0 0 760 560" role="img" aria-label={label}>
        <defs>
          <pattern id="about-compact-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" className="about-grid-line" />
          </pattern>
          <radialGradient id="about-compact-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(88 183 176)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="rgb(88 183 176)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect className="about-visual-ground" x="1" y="1" width="758" height="558" rx="30" />
        <rect className="about-visual-grid" x="1" y="1" width="758" height="558" rx="30" fill="url(#about-compact-grid)" />
        <ellipse cx="380" cy="278" rx="270" ry="220" fill="url(#about-compact-glow)" aria-hidden="true" />

        <g className="about-connectors" aria-hidden="true">
          <path data-about-connector pathLength="1" d="M222 280C258 280 274 280 298 280" />
          <path data-about-connector pathLength="1" d="M462 280C492 280 506 280 538 280" />
          <path className="about-connector-arrow" d="m286 272 12 8-12 8M526 272l12 8-12 8" />
        </g>

        <g className="about-stage about-stage--problem" data-about-stage transform="translate(140 280)">
          <circle className="about-stage-boundary" r="82" />
          <g className="about-scatter-lines">
            <path d="M-48-28 4-12 42-44M-42 36 4-12 46 32M-12-56 4-12-6 50" />
          </g>
          <g className="about-scatter-nodes">
            <circle cx="-48" cy="-28" r="7" />
            <circle cx="42" cy="-44" r="5" />
            <circle cx="-42" cy="36" r="5" />
            <circle cx="46" cy="32" r="7" />
            <circle cx="-12" cy="-56" r="4" />
            <circle cx="-6" cy="50" r="4" />
            <circle className="is-core" cx="4" cy="-12" r="10" />
          </g>
        </g>

        <g className="about-stage about-stage--system" data-about-stage transform="translate(380 280)">
          <rect className="about-system-frame" x="-82" y="-82" width="164" height="164" rx="32" />
          <rect className="about-system-core" x="-39" y="-39" width="78" height="78" rx="20" />
          <path className="about-system-lines" d="M-58-48H-42M42-48h16M-58 48h16M42 48h16M0-62v14M0 48v14" />
          <circle className="about-system-dot" r="8" />
        </g>

        <g className="about-stage about-stage--result" data-about-stage transform="translate(620 280)">
          <circle className="about-stage-boundary" r="82" />
          <ellipse className="about-result-orbit" rx="58" ry="32" transform="rotate(-24)" />
          <circle className="about-result-ring" r="38" />
          <circle className="about-result-core" r="10" />
          <circle className="about-result-satellite" cx="48" cy="-38" r="5" />
        </g>

        {scenes.map((scene, index) => (
          <g className="about-visual-label" transform={`translate(${centers[index]} 424)`} key={scene.id} aria-hidden="true">
            <text className="about-visual-number" textAnchor="middle">{scene.step}</text>
            <text className="about-visual-name" y="38" textAnchor="middle">{scene.label}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
