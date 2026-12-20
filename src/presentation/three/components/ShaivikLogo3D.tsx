"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import { usePointerPosition } from "../hooks/usePointerPosition";
import { useThreeScroll } from "../hooks/useThreeScroll";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";

function LogoMaterial({ texture, opacity = 1 }: { texture: THREE.Texture; opacity?: number }) {
  return (
    <shaderMaterial
      transparent
      depthWrite={false}
      depthTest
      side={THREE.DoubleSide}
      uniforms={{
        uTexture: { value: texture },
        uOpacity: { value: opacity },
      }}
      vertexShader={`
        varying vec2 vUv;

        void main() {
          vUv = uv;

          gl_Position =
            projectionMatrix *
            modelViewMatrix *
            vec4(position, 1.0);
        }
      `}
      fragmentShader={`
        uniform sampler2D uTexture;
        uniform float uOpacity;

        varying vec2 vUv;

        void main() {
          vec4 tex = texture2D(uTexture, vUv);

          /*
           * Keep the ORIGINAL logo colors.
           * Only remove pixels that are genuinely
           * close to black background.
           */

          vec3 rgb = tex.rgb;

          float maxChannel = max(
            max(rgb.r, rgb.g),
            rgb.b
          );

          float minChannel = min(
            min(rgb.r, rgb.g),
            rgb.b
          );

          /*
           * Background is close to neutral black.
           *
           * The logo contains strong blue/cyan values,
           * so don't use a simple brightness threshold.
           */
          float colorfulness = maxChannel - minChannel;

          float blackBackground =
            1.0 - smoothstep(
              0.008,
              0.035,
              maxChannel
            );

          /*
           * Neutral dark pixels are more likely to be
           * background than colorful blue pixels.
           */
          float neutralDark =
            1.0 - smoothstep(
              0.015,
              0.08,
              colorfulness
            );

          float backgroundMask =
            blackBackground * neutralDark;

          float alpha =
            (1.0 - backgroundMask) *
            tex.a *
            uOpacity;

          /*
           * Preserve original logo RGB.
           */
          gl_FragColor = vec4(rgb, alpha);

          if (alpha < 0.01) {
            discard;
          }
        }
      `}
    />
  );
}

export function ShaivikLogo3D() {
  const groupRef = useRef<THREE.Group>(null);

  const pointerRef = usePointerPosition();
  const scrollRef = useThreeScroll();
  const isReducedMotion = useReducedMotion();

  const logoTexture = useTexture("/logos/hero_logo_illustration.png");

  useEffect(() => {
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.wrapS = THREE.ClampToEdgeWrapping;
    logoTexture.wrapT = THREE.ClampToEdgeWrapping;

    logoTexture.minFilter = THREE.LinearFilter;
    logoTexture.magFilter = THREE.LinearFilter;

    logoTexture.generateMipmaps = false;
    logoTexture.needsUpdate = true;
  }, [logoTexture]);

  /*
   * Preserve the original image aspect ratio.
   * This prevents the logo from being stretched.
   */
  const logoAspect = useMemo(() => {
    const image = logoTexture.image as HTMLImageElement | undefined;

    if (!image) {
      return 1;
    }

    return image.naturalWidth / image.naturalHeight || 1;
  }, [logoTexture]);

  const baseHeight = 3.6;
  const baseWidth = baseHeight * logoAspect;

  useFrame((state) => {
    if (!groupRef.current || isReducedMotion) {
      return;
    }

    const time = state.clock.getElapsedTime();

    /*
     * Very subtle floating motion.
     */
    const floatX = Math.cos(time * 0.7) * 0.015;
    const floatY = Math.sin(time * 0.9) * 0.025;

    /*
     * Pointer interaction.
     */
    const pointerX = pointerRef.current.x * 0.12;
    const pointerY = pointerRef.current.y * 0.12;

    /*
     * Keep scroll influence extremely subtle.
     */
    const scrollOffset = scrollRef.current.progress * 0.08;

    const targetX = floatX + pointerX;
    const targetY = floatY + pointerY - scrollOffset;

    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.04;

    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.04;

    /*
     * Subtle rotation.
     */
    const targetRotX = -pointerY * 0.08;

    const targetRotY = pointerX * 0.08;

    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.04;

    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.04;

    groupRef.current.rotation.z +=
      (Math.sin(time * 0.5) * 0.004 - groupRef.current.rotation.z) * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={0.85}>
      {/*
       * BACK DEPTH
       *
       * Very subtle duplicate for depth.
       * No tinting or color modification.
       */}
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[baseWidth, baseHeight]} />

        <LogoMaterial texture={logoTexture} opacity={0.28} />
      </mesh>

      {/*
       * MAIN OFFICIAL LOGO
       *
       * This layer preserves the original
       * logo appearance.
       */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[baseWidth, baseHeight]} />

        <LogoMaterial texture={logoTexture} opacity={1} />
      </mesh>
    </group>
  );
}
