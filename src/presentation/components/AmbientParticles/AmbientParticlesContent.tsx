"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AMBIENT_PARTICLES_CONFIG, SPARKLE_COLORS } from "./ambientParticlesConfig";
import { PerformanceTier } from "@/presentation/three/config/performance-tier";

interface AmbientParticlesContentProps {
  tier: PerformanceTier;
  isReducedMotion: boolean;
}

const vertexShader = `
  uniform float uTime;
  uniform float uDpr;
  attribute float aSize;
  attribute float aOpacity;
  attribute float aPhase;
  attribute float aTwinkleSpeed;
  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vColor = color;
    
    // Dynamic twinkling animation
    float twinkle = 0.70 + 0.35 * sin(uTime * aTwinkleSpeed + aPhase);
    vOpacity = clamp(aOpacity * twinkle, 0.0, 1.0);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    
    // Calibrated point size with DPR attenuation
    gl_PointSize = aSize * uDpr * (16.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;
    
    // Radial glow
    float radial = smoothstep(0.5, 0.0, dist);

    // 4-point sparkle cross flare
    float crossShape = max(
      smoothstep(0.06, 0.0, abs(coord.x)),
      smoothstep(0.06, 0.0, abs(coord.y))
    ) * smoothstep(0.45, 0.0, dist);
    
    float alpha = (radial * 0.65 + crossShape * 0.55) * vOpacity;
    vec3 finalColor = vColor + vec3(crossShape * 0.5);
    
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function AmbientParticlesContent({ tier, isReducedMotion }: AmbientParticlesContentProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const [windowWidth, setWindowWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const particleCount = useMemo(() => {
    if (isReducedMotion) {
      if (windowWidth < 768) return 100;
      if (windowWidth < 1024) return 150;
      return 200;
    }
    let count = 300;
    if (windowWidth < 768) {
      count = 120; // Mobile: 120 falling sparkles
    } else if (windowWidth < 1024) {
      count = 200; // Tablet: 200 falling sparkles
    } else {
      count = 300; // Desktop: 300 falling sparkles
    }
    if (tier === "MEDIUM") count = Math.round(count * 0.85);
    if (tier === "LOW") count = Math.round(count * 0.7);
    return count;
  }, [windowWidth, tier, isReducedMotion]);

  const config = useMemo(() => {
    if (isReducedMotion) return AMBIENT_PARTICLES_CONFIG.REDUCED_MOTION;
    return AMBIENT_PARTICLES_CONFIG[tier];
  }, [tier, isReducedMotion]);

  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Generate falling star geometry attributes
  const [positions, initialX, fallSpeeds, colors, sizes, opacities, phases, twinkleSpeeds] = useMemo(() => {
    const count = particleCount;
    const pos = new Float32Array(count * 3);
    const initX = new Float32Array(count);
    const fallSpd = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const opac = new Float32Array(count);
    const ph = new Float32Array(count);
    const twSpd = new Float32Array(count);

    const parsedColors = SPARKLE_COLORS.map((c) => new THREE.Color(c));

    for (let i = 0; i < count; i++) {
      // 3D Frustum distribution (Y from -22 to +22)
      const x = (Math.random() - 0.5) * 44;
      const y = (Math.random() - 0.5) * 44;
      const z = (Math.random() - 0.5) * 12 - 1;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      initX[i] = x;

      // Color sampling
      const colorIndex = Math.floor(Math.random() * parsedColors.length);
      const color = parsedColors[colorIndex];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      // Size & Fall Speed distribution (Very slow, peaceful stardust float)
      const randTier = Math.random();
      if (randTier < 0.65) {
        // 65% Gentle Floating Sparkles: size 2.0–3.0px, fall speed 0.20–0.50 (ultra-slow float)
        sz[i] = 2.0 + Math.random() * 1.0;
        opac[i] = 0.50 + Math.random() * 0.25;
        fallSpd[i] = 0.20 + Math.random() * 0.30;
      } else if (randTier < 0.92) {
        // 27% Bright Medium Starlets: size 3.0–4.2px, fall speed 0.45–0.90
        sz[i] = 3.0 + Math.random() * 1.2;
        opac[i] = 0.65 + Math.random() * 0.25;
        fallSpd[i] = 0.45 + Math.random() * 0.45;
      } else {
        // 8% Brilliant Highlight Stars: size 4.5–6.0px, fall speed 0.80–1.40
        sz[i] = 4.5 + Math.random() * 1.5;
        opac[i] = 0.85 + Math.random() * 0.15;
        fallSpd[i] = 0.80 + Math.random() * 0.60;
      }

      ph[i] = Math.random() * Math.PI * 2;
      twSpd[i] = isReducedMotion ? 0 : 0.6 + Math.random() * 1.0;
    }

    return [pos, initX, fallSpd, col, sz, opac, ph, twSpd];
  }, [particleCount, isReducedMotion]);

  // Shader material
  const material = useMemo(() => {
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDpr: { value: dpr },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });
  }, []);

  useEffect(() => {
    if (material && typeof window !== "undefined") {
      material.uniforms.uDpr.value = window.devicePixelRatio || 1;
    }
  }, [material]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!config.enablePointerInteraction || isReducedMotion) return;
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [config.enablePointerInteraction, isReducedMotion]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !material) return;

    const time = state.clock.getElapsedTime();
    if (!isReducedMotion) {
      material.uniforms.uTime.value = time;
    }

    if (isReducedMotion) return;

    const points = pointsRef.current;
    const geo = points.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    if (!posAttr) return;

    const posArray = posAttr.array as Float32Array;
    const dt = Math.min(delta, 0.1);

    // Continuous top-to-bottom slow stardust float
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const speed = fallSpeeds[i];
      const phase = phases[i];
      const baseOriginalX = initialX[i];

      // Very slow downward float
      posArray[i3 + 1] -= speed * dt;

      // Lazy horizontal sway
      posArray[i3] = baseOriginalX + Math.sin(time * 0.6 + phase) * 0.8;

      // When particle floats below Y = -22, reset to top Y = +22
      if (posArray[i3 + 1] < -22) {
        posArray[i3 + 1] = 22;
        const newX = (Math.random() - 0.5) * 44;
        initialX[i] = newX;
        posArray[i3] = newX;
      }
    }

    posAttr.needsUpdate = true;

    if (config.enablePointerInteraction) {
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.02;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.02;
      points.rotation.y = mouseRef.current.x * 0.05;
      points.rotation.x = mouseRef.current.y * 0.05;
    }
  });

  return (
    <points ref={pointsRef} material={material}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aOpacity" args={[opacities, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aTwinkleSpeed" args={[twinkleSpeeds, 1]} />
      </bufferGeometry>
    </points>
  );
}
