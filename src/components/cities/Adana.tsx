import type { SVGProps } from "react";

export function Adana(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Adana illüstrasyonu: taş köprü kemerleri, nehir ve güneş"
      {...props}
    >
      <rect width="320" height="180" fill="#FFE7C2" />
      <circle cx="240" cy="50" r="26" fill="#FFD166" />
      <path d="M0 108 H320 V144 H0 Z" fill="#F2B880" />
      <path d="M24 144 a28 24 0 0 1 56 0 M104 144 a28 24 0 0 1 56 0 M184 144 a28 24 0 0 1 56 0 M264 144 a28 24 0 0 1 56 0" fill="#5B8DEF" />
      <rect y="140" width="320" height="40" fill="#5B8DEF" />
      <path d="M40 158 q14 -5 28 0 M170 164 q14 -5 28 0" fill="none" stroke="#CFE8FF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
