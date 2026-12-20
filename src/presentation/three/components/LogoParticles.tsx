"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDevicePerformance } from "../hooks/useDevicePerformance";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";

export function LogoParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { tier } = useDevicePerformance();
  const isReducedMotion = useReducedMotion();

  const particleCount = useMemo(() => {
    if (isReducedMotion) return 40;
    if (tier === "HIGH") return 350;
    if (tier === "MEDIUM") return 180;
    return 60;
  }, [tier, isReducedMotion]);

  // Generate sparse, elegant particle coordinates surrounding the 3D scene
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);

    const colorBlue = new THREE.Color("#0066ff");
    const colorCyan = new THREE.Color("#06b6d4");

    for (let i = 0; i < particleCount; i++) {
      // Volumetric distribution surrounding the logo
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 0.5;

      const mixRatio = Math.random();
      const finalColor = colorBlue.clone().lerp(colorCyan, mixRatio);

      col[i * 3] = finalColor.r;
      col[i * 3 + 1] = finalColor.g;
      col[i * 3 + 2] = finalColor.b;
    }

    return [pos, col];
  }, [particleCount]);

  useFrame((_, delta) => {
    if (!pointsRef.current || isReducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.02;
    pointsRef.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
