import { site } from "@/config/site";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark${compact ? " brand-mark--compact" : ""}`}>
      <img src="/avatar.png" alt="" width={32} height={32} />
      <span className="brand-mark__name">{site.name}</span>
    </span>
  );
}
