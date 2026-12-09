import type { ReactNode } from "react";

type SceneId =
  | "problem"
  | "understanding"
  | "system"
  | "automation"
  | "ai"
  | "result";

type Props = {
  id: SceneId;
};

/**
 * Lightweight SVG diagrams for the About process story.
 * Motion is driven by parent GSAP (data-about-motion hooks).
 */
export function AboutProcessVisual({ id }: Props) {
  switch (id) {
    case "problem":
      return <ProblemVisual />;
    case "understanding":
      return <UnderstandingVisual />;
    case "system":
      return <SystemVisual />;
    case "automation":
      return <AutomationVisual />;
    case "ai":
      return <AiVisual />;
    case "result":
      return <ResultVisual />;
    default:
      return null;
  }
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      className="about-diagram"
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function ProblemVisual() {
  return (
    <Frame>
      <g data-about-motion="noise">
        {[
          [72, 64],
          [210, 48],
          [340, 70],
          [120, 150],
          [250, 130],
          [380, 160],
          [90, 240],
          [200, 250],
          [320, 230],
          [400, 260],
          [160, 90],
          [300, 110],
        ].map(([x, y], i) => (
          <circle
            key={i}
            className="about-diagram-node about-diagram-node--chaos"
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 5 : 3.5}
            data-about-motion="dot"
          />
        ))}
        <path
          className="about-diagram-line about-diagram-line--faint"
          d="M72 64 L210 48 M210 48 L120 150 M340 70 L250 130 M380 160 L200 250 M90 240 L320 230"
          data-about-motion="jitter"
        />
      </g>
    </Frame>
  );
}

function UnderstandingVisual() {
  return (
    <Frame>
      <g data-about-motion="map">
        <path
          className="about-diagram-line"
          d="M80 160 L180 100 L280 140 L380 80"
          data-about-motion="path"
        />
        <path
          className="about-diagram-line about-diagram-line--soft"
          d="M180 100 L200 220 L300 240"
          data-about-motion="path"
        />
        {[
          [80, 160],
          [180, 100],
          [280, 140],
          [380, 80],
          [200, 220],
          [300, 240],
        ].map(([x, y], i) => (
          <circle
            key={i}
            className={`about-diagram-node${i === 1 || i === 4 ? " about-diagram-node--hot" : ""}`}
            cx={x}
            cy={y}
            r={6}
            data-about-motion="dot"
          />
        ))}
      </g>
    </Frame>
  );
}

function SystemVisual() {
  return (
    <Frame>
      <g data-about-motion="grid">
        <rect
          className="about-diagram-panel"
          x="40"
          y="70"
          width="100"
          height="180"
          rx="10"
          data-about-motion="panel"
        />
        <rect
          className="about-diagram-panel about-diagram-panel--core"
          x="190"
          y="50"
          width="120"
          height="220"
          rx="12"
          data-about-motion="panel"
        />
        <rect
          className="about-diagram-panel"
          x="340"
          y="70"
          width="100"
          height="180"
          rx="10"
          data-about-motion="panel"
        />
        <path
          className="about-diagram-line"
          d="M140 160 H190 M310 160 H340"
          data-about-motion="path"
        />
        <text className="about-diagram-caption" x="90" y="168" textAnchor="middle">
          in
        </text>
        <text className="about-diagram-caption" x="250" y="168" textAnchor="middle">
          core
        </text>
        <text className="about-diagram-caption" x="390" y="168" textAnchor="middle">
          out
        </text>
      </g>
    </Frame>
  );
}

function AutomationVisual() {
  return (
    <Frame>
      <g data-about-motion="flow">
        <path
          className="about-diagram-track"
          d="M60 160 C140 60, 220 260, 300 160 S420 80, 440 160"
          data-about-motion="track"
        />
        <circle
          className="about-diagram-token"
          cx="60"
          cy="160"
          r="7"
          data-about-motion="token"
        />
        <circle
          className="about-diagram-token about-diagram-token--b"
          cx="220"
          cy="200"
          r="5"
          data-about-motion="token"
        />
        <circle
          className="about-diagram-token about-diagram-token--c"
          cx="360"
          cy="120"
          r="6"
          data-about-motion="token"
        />
        <g className="about-diagram-manual" data-about-motion="manual">
          <rect x="150" y="250" width="44" height="28" rx="4" />
          <rect x="210" y="250" width="44" height="28" rx="4" />
          <rect x="270" y="250" width="44" height="28" rx="4" />
        </g>
      </g>
    </Frame>
  );
}

function AiVisual() {
  return (
    <Frame>
      <g data-about-motion="ai">
        <path
          className="about-diagram-line about-diagram-line--soft"
          d="M70 180 H410 M140 80 V240 M260 60 V260 M360 100 V220"
        />
        {[140, 260, 360].map((x, i) => (
          <circle
            key={x}
            className={`about-diagram-node${i === 1 ? " about-diagram-node--ai" : ""}`}
            cx={x}
            cy={i === 0 ? 180 : i === 1 ? 120 : 180}
            r={i === 1 ? 9 : 5}
            data-about-motion="dot"
          />
        ))}
        <circle
          className="about-diagram-spark"
          cx="260"
          cy="120"
          r="18"
          data-about-motion="spark"
        />
      </g>
    </Frame>
  );
}

function ResultVisual() {
  return (
    <Frame>
      <g data-about-motion="result">
        <ellipse
          className="about-diagram-orbit"
          cx="240"
          cy="160"
          rx="160"
          ry="90"
          data-about-motion="orbit"
        />
        <ellipse
          className="about-diagram-orbit about-diagram-orbit--inner"
          cx="240"
          cy="160"
          rx="95"
          ry="52"
          data-about-motion="orbit"
        />
        <circle
          className="about-diagram-node about-diagram-node--core"
          cx="240"
          cy="160"
          r="14"
          data-about-motion="dot"
        />
        {[
          [110, 120, "CEEA"],
          [370, 120, "AI"],
          [140, 220, "Bug"],
          [340, 220, "Auto"],
        ].map(([x, y, label], i) => (
          <g key={i} data-about-motion="satellite">
            <circle className="about-diagram-node" cx={x as number} cy={y as number} r={8} />
            <text
              className="about-diagram-caption"
              x={x as number}
              y={(y as number) + 28}
              textAnchor="middle"
            >
              {label as string}
            </text>
          </g>
        ))}
      </g>
    </Frame>
  );
}
