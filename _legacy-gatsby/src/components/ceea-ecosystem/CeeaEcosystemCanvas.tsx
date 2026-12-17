"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState, type MutableRefObject } from "react";
import { EcosystemScene } from "./scene/EcosystemScene";

type Props = {
  progressRef: MutableRefObject<number>;
  ariaLabel: string;
};

export function CeeaEcosystemCanvas({ progressRef, ariaLabel }: Props) {
  const mobile = useMobileQuality();

  return (
    <div className="ceea-canvas" role="img" aria-label={ariaLabel}>
      <Canvas
        dpr={mobile ? [1, 1.1] : [1, 1.5]}
        camera={{ position: [-6.2, 2.1, 5.4], fov: mobile ? 48 : 42, near: 0.1, far: 40 }}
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
          <EcosystemScene progressRef={progressRef} mobile={mobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function useMobileQuality() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px), (pointer: coarse)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return mobile;
}

export default CeeaEcosystemCanvas;
