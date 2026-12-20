"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useDevicePerformance } from "@/presentation/three/hooks/useDevicePerformance";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { AmbientParticlesContent } from "./AmbientParticlesContent";
import { SPARKLE_COLORS } from "./ambientParticlesConfig";

function CSSSparkleFallback() {
  const isReducedMotion = useReducedMotion();
  const sparkles = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      left: `${(i * 13 + 7) % 98}%`,
      size: i % 12 === 0 ? "5px" : i % 4 === 0 ? "3.5px" : "2px",
      color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
      opacity: i % 12 === 0 ? 0.95 : 0.7,
      duration: `${14 + (i % 6) * 3}s`,
      delay: `${(i % 7) * 1.2}s`,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes sparkleFallCSS {
          0% { transform: translateY(-5vh); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 0.8; }
          100% { transform: translateY(105vh); opacity: 0; }
        }
      `}</style>
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full"
          style={{
            top: 0,
            left: s.left,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            opacity: s.opacity,
            boxShadow: `0 0 8px ${s.color}`,
            animation: !isReducedMotion
              ? `sparkleFallCSS ${s.duration} linear infinite`
              : "none",
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

export function AmbientParticles() {
  const { tier, config } = useDevicePerformance();
  const isReducedMotion = useReducedMotion();
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);

  // Safely check WebGL context availability on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const canvas = document.createElement("canvas");
      const isSupported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
      setHasWebGL(isSupported);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // WebGL fallback — render lightweight CSS sparkle layer
  if (!hasWebGL) {
    return <CSSSparkleFallback />;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={config.dpr}
        gl={{
          antialias: false,
          powerPreference: "low-power",
          alpha: true,
        }}
        camera={{
          fov: 60,
          position: [0, 0, 12],
          near: 0.1,
          far: 1000,
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <AmbientParticlesContent tier={tier} isReducedMotion={isReducedMotion} />
      </Canvas>
    </div>
  );
}
