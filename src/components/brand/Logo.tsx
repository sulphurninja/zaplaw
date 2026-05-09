import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** "default" for light backgrounds, "light" for dark backgrounds (inverts the dark portions of the mark). */
  variant?: "default" | "light";
  /** Visual width in px. Height is auto. Default 180. */
  width?: number;
  /** When provided, sizes by height (px) instead of width. Useful in fixed-height shells (header). */
  height?: number;
  asLink?: boolean;
}

const NATURAL_W = 870;
const NATURAL_H = 241;

/**
 * The ZapLaw brand mark — a single image asset (/public/logo.png) used everywhere.
 * The asset contains the icon, wordmark and tagline; size it to context.
 */
export function Logo({
  className,
  variant = "default",
  width = 180,
  height,
  asLink = false,
}: LogoProps) {
  const sizedByHeight = typeof height === "number";
  const renderW = sizedByHeight
    ? Math.round((height as number) * (NATURAL_W / NATURAL_H))
    : width;
  const renderH = sizedByHeight ? height! : Math.round(width * (NATURAL_H / NATURAL_W));

  const inner = (
    <Image
      src="/logo.png"
      alt="ZapLaw — The AI Legal Workspace for India"
      width={NATURAL_W}
      height={NATURAL_H}
      priority
      sizes={`${renderW}px`}
      className={cn(
        "select-none object-contain",
        variant === "light" && "brightness-0 invert"
      )}
      style={{ width: renderW, height: renderH }}
    />
  );

  if (asLink) {
    return (
      <Link
        href="/"
        aria-label="ZapLaw home"
        className={cn("inline-flex items-center shrink-0", className)}
      >
        {inner}
      </Link>
    );
  }
  return (
    <span className={cn("inline-flex items-center shrink-0", className)}>
      {inner}
    </span>
  );
}
