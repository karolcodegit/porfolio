/**
 * Continuous About journey visual — one SVG that morphs chaos → structure,
 * plus real product screens that emerge in the result phase.
 */

export const ABOUT_SCROLL_VH = 1200;
export const ABOUT_SCRUB = 1.25;

/** Node layout keyframes (viewBox 0 0 480 320), 12 nodes. */
export const NODE_FRAMES: Array<Array<{ x: number; y: number; r: number }>> = [
  // 0 Problem — chaos
  [
    { x: 58, y: 48, r: 4 },
    { x: 150, y: 72, r: 5 },
    { x: 260, y: 40, r: 3.5 },
    { x: 360, y: 88, r: 4.5 },
    { x: 90, y: 150, r: 3.5 },
    { x: 200, y: 140, r: 5 },
    { x: 310, y: 160, r: 4 },
    { x: 400, y: 130, r: 3.5 },
    { x: 70, y: 240, r: 4 },
    { x: 180, y: 250, r: 5 },
    { x: 290, y: 230, r: 3.5 },
    { x: 390, y: 260, r: 4 },
  ],
  // 1 Understanding — mapped network
  [
    { x: 80, y: 160, r: 5 },
    { x: 160, y: 90, r: 6 },
    { x: 160, y: 220, r: 5 },
    { x: 250, y: 140, r: 6 },
    { x: 250, y: 200, r: 5 },
    { x: 340, y: 100, r: 5 },
    { x: 340, y: 230, r: 5 },
    { x: 410, y: 160, r: 6 },
    { x: 120, y: 140, r: 4 },
    { x: 200, y: 160, r: 4 },
    { x: 300, y: 160, r: 4 },
    { x: 380, y: 180, r: 4 },
  ],
  // 2 System — in / core / out columns
  [
    { x: 90, y: 90, r: 5 },
    { x: 90, y: 160, r: 5 },
    { x: 90, y: 230, r: 5 },
    { x: 240, y: 80, r: 6 },
    { x: 240, y: 140, r: 7 },
    { x: 240, y: 200, r: 6 },
    { x: 240, y: 250, r: 5 },
    { x: 390, y: 90, r: 5 },
    { x: 390, y: 160, r: 5 },
    { x: 390, y: 230, r: 5 },
    { x: 165, y: 160, r: 3 },
    { x: 315, y: 160, r: 3 },
  ],
  // 3 Automation — flow path
  [
    { x: 50, y: 160, r: 5 },
    { x: 100, y: 120, r: 4 },
    { x: 150, y: 100, r: 4 },
    { x: 200, y: 140, r: 5 },
    { x: 250, y: 200, r: 4 },
    { x: 300, y: 220, r: 4 },
    { x: 350, y: 160, r: 5 },
    { x: 400, y: 110, r: 4 },
    { x: 430, y: 160, r: 5 },
    { x: 180, y: 260, r: 3 },
    { x: 240, y: 260, r: 3 },
    { x: 300, y: 260, r: 3 },
  ],
  // 4 AI — selective spark
  [
    { x: 100, y: 160, r: 4 },
    { x: 160, y: 120, r: 4 },
    { x: 160, y: 200, r: 4 },
    { x: 240, y: 100, r: 8 },
    { x: 240, y: 160, r: 5 },
    { x: 240, y: 220, r: 4 },
    { x: 320, y: 120, r: 4 },
    { x: 320, y: 200, r: 4 },
    { x: 380, y: 160, r: 4 },
    { x: 200, y: 160, r: 3 },
    { x: 280, y: 160, r: 3 },
    { x: 240, y: 60, r: 3 },
  ],
  // 5 Result — calm orbit (nodes settle; products take focus)
  [
    { x: 240, y: 160, r: 10 },
    { x: 120, y: 110, r: 6 },
    { x: 360, y: 110, r: 6 },
    { x: 120, y: 210, r: 6 },
    { x: 360, y: 210, r: 6 },
    { x: 180, y: 90, r: 4 },
    { x: 300, y: 90, r: 4 },
    { x: 180, y: 230, r: 4 },
    { x: 300, y: 230, r: 4 },
    { x: 240, y: 70, r: 3 },
    { x: 240, y: 250, r: 3 },
    { x: 80, y: 160, r: 3 },
  ],
];

type Props = {
  reduced?: boolean;
};

export function AboutJourney({ reduced }: Props) {
  const nodes = NODE_FRAMES[0];

  return (
    <div className={`about-journey-visual${reduced ? " is-static" : ""}`}>
      <svg
        className="about-journey-svg"
        viewBox="0 0 480 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="about-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="rgb(30 58 95)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="rgb(12 17 27)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="320" fill="url(#about-glow)" />

        {/* Structure guides — fade in from system phase */}
        <g className="about-guides" data-about-layer="guides" opacity="0">
          <rect
            className="about-guide-panel"
            x="40"
            y="55"
            width="100"
            height="210"
            rx="12"
          />
          <rect
            className="about-guide-panel about-guide-panel--core"
            x="180"
            y="40"
            width="120"
            height="240"
            rx="14"
          />
          <rect
            className="about-guide-panel"
            x="340"
            y="55"
            width="100"
            height="210"
            rx="12"
          />
        </g>

        <path
          className="about-flow-track"
          data-about-layer="track"
          d="M50 160 C140 70, 220 250, 300 160 S420 90, 430 160"
          opacity="0"
        />

        <ellipse
          className="about-orbit"
          data-about-layer="orbit"
          cx="240"
          cy="160"
          rx="150"
          ry="85"
          opacity="0"
        />

        <g data-about-layer="edges" className="about-edges" opacity="0.25">
          <path data-about-edge="0" d="M80 160 L160 90" />
          <path data-about-edge="1" d="M80 160 L160 220" />
          <path data-about-edge="2" d="M160 90 L250 140" />
          <path data-about-edge="3" d="M160 220 L250 200" />
          <path data-about-edge="4" d="M250 140 L340 100" />
          <path data-about-edge="5" d="M250 200 L340 230" />
          <path data-about-edge="6" d="M340 100 L410 160" />
          <path data-about-edge="7" d="M340 230 L410 160" />
        </g>

        <circle
          className="about-spark"
          data-about-layer="spark"
          cx="240"
          cy="100"
          r="22"
          opacity="0"
        />

        <g data-about-layer="nodes">
          {nodes.map((n, i) => (
            <circle
              key={i}
              className="about-node"
              data-about-node={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
            />
          ))}
        </g>

        <g className="about-manual" data-about-layer="manual" opacity="0">
          <rect x="170" y="268" width="36" height="22" rx="3" />
          <rect x="222" y="268" width="36" height="22" rx="3" />
          <rect x="274" y="268" width="36" height="22" rx="3" />
        </g>
      </svg>

      {/* Real product frames — result phase only */}
      <div className="about-products" data-about-layer="products" aria-hidden="true">
        <figure className="about-product about-product--a">
          <img
            src="/projects/ceea/course-neurology.webp"
            alt=""
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
          />
          <figcaption>CEEA</figcaption>
        </figure>
        <figure className="about-product about-product--b">
          <img
            src="/projects/ceea/participant-portal.webp"
            alt=""
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Portal</figcaption>
        </figure>
        <figure className="about-product about-product--c">
          <img
            src="/projects/ceea/admin-panel.webp"
            alt=""
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Admin</figcaption>
        </figure>
      </div>
    </div>
  );
}
