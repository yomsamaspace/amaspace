import { useState } from "react";

type BrandLogoProps = {
  variant?: "mark" | "full";
  invertOnDark?: boolean;
  className?: string;
};

export function BrandLogo({ variant = "full", invertOnDark = false, className = "" }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const src = variant === "mark"
    ? "/amaspace-logo-icon.jpeg"
    : invertOnDark ? "/brand/amaspace-dark.png" : "/brand/amaspace-light.png";

  if (failed) {
    return (
      <span className={"inline-flex flex-col " + (invertOnDark ? "text-white " : "text-[#071b36] ") + className}>
        <span className="text-2xl font-bold tracking-[0.08em]">AMASPACE</span>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em]">Engineering Services</span>
      </span>
    );
  }

  const size = variant === "mark"
    ? "h-10 w-10"
    : invertOnDark ? "h-auto w-[176px]" : "h-[72px] w-auto sm:h-[88px]";

  return (
    <img
      src={src}
      alt="AMASPACE Engineering Services"
      width={variant === "mark" ? 40 : 640}
      height={variant === "mark" ? 40 : invertOnDark ? 399 : 401}
      className={size + " shrink-0 object-contain " + className}
      onError={() => setFailed(true)}
    />
  );
}
