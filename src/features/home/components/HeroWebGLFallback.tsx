import Image from "next/image";

export function HeroWebGLFallback() {
  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center p-6 bg-transparent">
      <div className="relative w-48 h-48 sm:w-64 sm:h-64 drop-shadow-[0_0_35px_rgba(0,102,255,0.4)]">
        <Image
          src="/logos/shaivik-s-logo.png"
          alt="Shaivik Technologies Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}
