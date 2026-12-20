"use client";

import { useDevicePerformance } from "../hooks/useDevicePerformance";

export function DefaultLighting() {
  const { config } = useDevicePerformance();

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        castShadow={config.shadows}
        shadow-mapSize-width={config.shadows ? 1024 : 512}
        shadow-mapSize-height={config.shadows ? 1024 : 512}
      />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#0066ff" />
      <pointLight position={[5, -5, 5]} intensity={0.3} color="#06b6d4" />
    </>
  );
}
