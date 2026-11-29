import type { SVGProps } from "react";

export function Dalaman(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Dalaman illüstrasyonu: turkuaz lagün, çam tepeleri ve güneş"
      {...props}
    >
      <rect width="320" height="180" fill="#CFE8FF" />
      <circle cx="248" cy="48" r="24" fill="#FFD166" />
      <path d="M0 118 Q 70 64 150 96 T 320 108 V180 H0 Z" fill="#5CB48B" />
      <path d="M0 132 Q 110 104 210 124 T 320 122 V180 H0 Z" fill="#3B8AE8" />
      <path d="M40 144 q14 -6 28 0 M160 150 q14 -6 28 0 M240 138 q12 -5 24 0" fill="none" stroke="#CFE8FF" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 158 Q 140 144 320 162 V180 H0 Z" fill="#FFE3A3" />
    </svg>
  );
}
