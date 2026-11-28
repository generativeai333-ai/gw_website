import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  boxed?: boolean;
}

export function BrandMark({
  dim = 36,
  boxed = true,
}: {
  dim?: number;
  boxed?: boolean;
}) {
  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {boxed && <rect width="64" height="64" rx="16" fill="#1D334A" />}
      <g transform={boxed ? "translate(6.4, 6.4) scale(0.8)" : undefined}>
        {/* Top-to-left C-arc of the G */}
        <path
          d="M36 11.5C28.8 9.8 21.1 12.1 16.1 17.6C11.1 23.1 9.8 31.1 12.7 38"
          stroke="#FF7A59"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        {/* Bottom-left node on the G arc */}
        <circle cx="17.2" cy="44.2" r="3.4" fill="#FF7A59" />
        {/* Bottom node on the G arc */}
        <circle cx="26.4" cy="49.5" r="3.4" fill="#FF7A59" />
        {/* Bottom-right G arc + chat-bubble tail + horizontal crossbar */}
        <path
          d="M34.2 50.6C38.6 50.3 42.6 48.6 45.8 45.8L51.5 49.2L49.4 42.3C51.4 39.2 52.5 35.6 52.5 31.8H41.5"
          stroke="#FF7A59"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Diagonal upward-right growth arrow shaft */}
        <path
          d="M30.5 33.5L47.5 16.5"
          stroke="#FF7A59"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        {/* Solid triangular arrowhead */}
        <path
          d="M52.8 11.2L39.5 14.4L49.6 24.5L52.8 11.2Z"
          fill="#FF7A59"
        />
        {/* Inner network nodes: top-left pair */}
        <line
          x1="21"
          y1="26"
          x2="26.5"
          y2="20.5"
          stroke="#FF7A59"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="20.5" cy="26.5" r="2.7" fill="#FF7A59" />
        <circle cx="27" cy="20" r="2.7" fill="#FF7A59" />
        {/* Inner network nodes: lower-right curve */}
        <path
          d="M27.5 39.5L35 41L41.5 37"
          stroke="#FF7A59"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="39.5" r="2.7" fill="#FF7A59" />
        <circle cx="35" cy="41" r="2.7" fill="#FF7A59" />
        <circle cx="41.5" cy="37" r="2.7" fill="#FF7A59" />
      </g>
    </svg>
  );
}

export function BrandLogo({
  size = "md",
  showWordmark = true,
  boxed = true,
}: BrandLogoProps) {
  const iconDim = size === "sm" ? 30 : size === "lg" ? 42 : 36;
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-[21px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none" aria-label="GrowWhats">
      <BrandMark dim={iconDim} boxed={boxed} />
      {showWordmark && (
        <span
          aria-hidden="true"
          className={`font-extrabold tracking-tight leading-none ${textSize}`}
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          <span className="text-[#2E475D]">Grow</span>
          <span className="text-[#FF7A59]">Whats</span>
        </span>
      )}
    </span>
  );
}
