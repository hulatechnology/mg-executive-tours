import Image from "next/image";
import Link from "next/link";

// The client's map-pin logo (cut out from their yellow artwork) beside the business name.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MG Executive Travel & Tours, home">
      <Image src="/images/site/logo-pin.webp" alt="" width={36} height={44} priority className="h-11 w-auto drop-shadow-sm" />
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
