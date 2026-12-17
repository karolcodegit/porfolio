"use client";

import { Canvas } from "@react-three/fiber";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { Vector3, type PerspectiveCamera } from "three";
import type { CeeaEcosystemBeat, Locale } from "../../content";
import { EcosystemScene, type MockupStage, type StageId } from "./scene/EcosystemScene";
import {
  AdminMockup,
  AiMockup,
  AutomationCard,
  CertificateMockup,
  ParticipantMockup,
  PublicSiteMockup,
} from "./scene/UiMockups";

type Props = {
  progressRef: MutableRefObject<number>;
  activeBeat: number;
  ariaLabel: string;
  locale: Locale;
  beats: CeeaEcosystemBeat[];
};

type CameraBridge = {
  camera: PerspectiveCamera | null;
  stages: MockupStage[];
};

const MOCKUPS: Record<StageId, (props: { locale: Locale }) => React.JSX.Element> = {
  public: PublicSiteMockup,
  automation: AutomationCard,
  participant: ParticipantMockup,
  certificate: CertificateMockup,
  admin: AdminMockup,
  ai: AiMockup,
};

export function CeeaEcosystemCanvas({
  progressRef,
  activeBeat,
  ariaLabel,
  locale,
  beats,
}: Props) {
  const mobile = useMediaQuery("(max-width: 800px), (pointer: coarse)");
  const wide = useMediaQuery("(min-width: 1024px)");
  const bridgeRef = useRef<CameraBridge>({ camera: null, stages: [] });
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let raf = 0;
    const v = new Vector3();
    const worldPos = new Vector3();
    const tick = () => {
      const { camera, stages } = bridgeRef.current;
      if (camera) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        for (let i = 0; i < beats.length; i++) {
          const el = cardRefs.current[i];
          const stage = stages.find((s) => s.id === beats[i].id);
          if (!el || !stage) continue;

          worldPos.set(stage.position[0], stage.position[1], stage.position[2]);
          v.copy(worldPos).project(camera);

          const px = (v.x * 0.5 + 0.5) * w;
          const py = (-v.y * 0.5 + 0.5) * h;
          const dist = camera.position.distanceTo(worldPos);
          const fovRad = (camera.fov * Math.PI) / 180;
          const pixelsPerUnit = h / (2 * Math.tan(fovRad / 2) * Math.max(dist, 0.1));

          const opacity = Math.max(0, Math.min(1, stage.visibility));
          el.style.opacity = String(opacity);
          el.style.display = opacity > 0.005 ? "block" : "none";
          el.style.zIndex = String(Math.round(stage.visibility * 10));
          el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${(pixelsPerUnit * stage.scale).toFixed(4)}) rotateZ(${stage.rotationZ.toFixed(4)}rad) rotateY(${stage.rotationY.toFixed(4)}rad) rotateX(${stage.rotationX.toFixed(4)}rad)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [beats]);

  return (
    <div className="ceea-canvas" role="img" aria-label={ariaLabel}>
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.5]}
        camera={{
          position: wide ? [-4.9, 1.05, 6.35] : [0, 0.6, 6.55],
          fov: mobile ? 50 : 42,
          near: 0.1,
          far: 40,
        }}
        gl={{
          antialias: !mobile,
          alpha: false,
          powerPreference: mobile ? "low-power" : "high-performance",
          stencil: false,
          depth: true,
        }}
        performance={{ min: mobile ? 0.3 : 0.5 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <EcosystemScene
            progressRef={progressRef}
            mobile={mobile}
            wide={wide}
            beats={beats}
            bridgeRef={bridgeRef}
          />
        </Suspense>
      </Canvas>

      <div className="ceea-mockup-layer" aria-hidden="true">
        {beats.map((beat, i) => {
          const Mockup = MOCKUPS[beat.id];
          return (
            <div
              key={beat.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`ceea-proj-card${i === activeBeat ? " is-active" : ""}`}
            >
              <Mockup locale={locale} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMatches(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

export default CeeaEcosystemCanvas;
