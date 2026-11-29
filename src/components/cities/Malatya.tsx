import type { SVGProps } from "react";

export function Malatya(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Malatya illüstrasyonu: dağlar, kayısı bahçeleri ve güneşli gökyüzü"
      {...props}
    >
      <rect width="320" height="180" fill="#EAF3FF" />
      <circle cx="88" cy="50" r="24" fill="#FFD166" />
      <path d="M0 122 L 82 68 L 154 106 L 230 64 L 320 116 V180 H0 Z" fill="#9CC3FF" />
      <path d="M0 132 Q 110 108 210 128 T 320 124 V180 H0 Z" fill="#70B77E" />
      <circle cx="96" cy="142" r="7" fill="#FF8A65" />
      <circle cx="148" cy="150" r="7" fill="#FFD166" />
      <circle cx="222" cy="144" r="7" fill="#FF8A65" />
    </svg>
  );
}
