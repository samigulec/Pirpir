import type { SVGProps } from "react";

export function Samsun(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Samsun illüstrasyonu: Karadeniz kıyısı, yeşil tepeler ve dalgalar"
      {...props}
    >
      <rect width="320" height="180" fill="#D6ECFF" />
      <circle cx="76" cy="52" r="22" fill="#FFD166" />
      <path d="M0 112 Q 90 66 184 94 T 320 88 V180 H0 Z" fill="#4CAF7A" />
      <path d="M0 126 Q 120 98 220 118 T 320 116 V180 H0 Z" fill="#2F5BD3" />
      <path d="M26 144 q12 -6 24 0 M116 154 q12 -6 24 0 M216 142 q14 -6 28 0" fill="none" stroke="#9CC3FF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
