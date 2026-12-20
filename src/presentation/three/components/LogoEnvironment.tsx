"use client";

export function LogoEnvironment() {
  return (
    <>
      <ambientLight intensity={0.5} />

      {/* Key Blue Light */}
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#0066ff" />

      {/* Cyan Rim Light */}
      <directionalLight position={[-5, -4, 3]} intensity={1.0} color="#06b6d4" />

      {/* Deep Navy Fill Light */}
      <pointLight position={[0, 0, -4]} intensity={0.8} color="#050814" />
    </>
  );
}
