"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useDevicePerformance } from "../hooks/useDevicePerformance";
import { getResponsiveCameraSettings } from "../camera/camera-config";
import { WebGLFallback } from "./WebGLFallback";

interface ThreeCanvasProps {
  children: React.ReactNode;
  className?: string;
  fallbackMessage?: string;
}

export function ThreeCanvas({
  children,
  className = "w-full h-full min-h-[400px]",
  fallbackMessage,
}: ThreeCanvasProps) {
  const { config } = useDevicePerformance();
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [cameraSettings, setCameraSettings] = useState(() => getResponsiveCameraSettings(1200));

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check WebGL availability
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

    // Responsive camera updates
    const updateCamera = () => {
      setCameraSettings(getResponsiveCameraSettings(window.innerWidth));
    };

    updateCamera();
    window.addEventListener("resize", updateCamera, { passive: true });
    return () => window.removeEventListener("resize", updateCamera);
  }, []);

  if (!hasWebGL) {
    return <WebGLFallback message={fallbackMessage} />;
  }

  return (
    <div className={`relative ${className}`}>
      <Canvas
        dpr={config.dpr}
        gl={{
          antialias: config.antialias,
          powerPreference: config.powerPreference,
          alpha: true,
        }}
        camera={{
          fov: cameraSettings.fov,
          position: cameraSettings.position,
          near: 0.1,
          far: 1000,
        }}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      >
        {children}
      </Canvas>
    </div>
  );
}
