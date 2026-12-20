"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DefaultLighting } from "../../lighting/DefaultLighting";
import { usePointerPosition } from "../../hooks/usePointerPosition";
import { useThreeScroll } from "../../hooks/useThreeScroll";

export function TestScene() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  const pointerRef = usePointerPosition();
  const scrollRef = useThreeScroll();

  useFrame((_, delta) => {
    // 1. Frame-based object rotation (no React state updates)
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y -= delta * 0.3;
    }

    // 2. Parallax camera/group offset from pointer and scroll
    if (groupRef.current) {
      const targetX = pointerRef.current.x * 0.5;
      const targetY = pointerRef.current.y * 0.5 - scrollRef.current.progress * 0.8;

      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
    }
  });

  return (
    <>
      <DefaultLighting />
      <group ref={groupRef}>
        {/* Procedural Box Mesh */}
        <mesh ref={meshRef} position={[-1.2, 0, 0]}>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial color="#0066ff" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Procedural Sphere Mesh */}
        <mesh ref={sphereRef} position={[1.2, 0, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.2} metalness={0.9} />
        </mesh>
      </group>
    </>
  );
}
