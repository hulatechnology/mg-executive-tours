import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MG Executive Travel & Tours, home">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-[15px] font-semibold tracking-wide ${
          light ? "border-gold-btn/70 text-gold-btn" : "border-gold text-navy"
        }`}
      >
        MG
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-[17px] font-semibold ${light ? "text-white" : "text-navy"}`}>
          MG Executive
        </span>
        <span className={`block text-[10.5px] font-medium uppercase tracking-[0.22em] ${light ? "text-white/70" : "text-gold-text"}`}>
          Travel &amp; Tours
        </span>
      </span>
    </Link>
  );
}
