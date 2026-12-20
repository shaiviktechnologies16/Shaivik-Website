"use client";

import { ShaivikLogo3D } from "../../components/ShaivikLogo3D";
import { LogoParticles } from "../../components/LogoParticles";
import { LogoEnvironment } from "../../components/LogoEnvironment";

export function HeroScene() {
  return (
    <>
      <LogoEnvironment />
      <LogoParticles />
      <ShaivikLogo3D />
    </>
  );
}
