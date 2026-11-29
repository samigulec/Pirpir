import { Link } from "@/i18n/navigation";
import { brand } from "@/config/brand";
import { Pirpir } from "./characters";

/** Logo işareti: sevinen Pırpır (çevresindeki boşluk kırpılmış). `size` yüksekliktir. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return <Pirpir happy viewBox="16 14 176 112" width={Math.round(size * 1.57)} height={size} role={undefined} aria-label={undefined} aria-hidden="true" />;
}

/** Yazı logosu: "vlucht" lacivert, "deal" canlı mercan-turuncu (#FF5A36), ".nl" yumuşak gri. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-bold tracking-[-0.02em] ${className}`}>
      vlucht<span className="text-coral-vivid">deal</span>
      <span className="ml-[1px] text-[0.64em] font-bold text-muted">.nl</span>
    </span>
  );
}

export function Logo({ compact = false, tight = false }: { compact?: boolean; tight?: boolean }) {
  return (
    <Link href="/" aria-label={brand.name} className="flex items-center gap-2 text-ink no-underline">
      {compact ? (
        <>
          <LogoMark size={28} />
          <Wordmark className="text-[25px]" />
        </>
      ) : (
        <>
          <LogoMark />
          <Wordmark className={`text-[28px] ${tight ? "tracking-[-0.01em]" : ""}`} />
        </>
      )}
    </Link>
  );
}
