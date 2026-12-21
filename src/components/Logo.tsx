import Image from "next/image";
import Link from "next/link";

// The client's map-pin logo on its yellow tile (as in their artwork) beside the business name.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MG Executive Travel & Tours, home">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6e667] ring-2 ring-[#c9c93a] shadow-sm">
        <Image src="/images/site/logo-pin.webp" alt="" width={30} height={37} priority className="h-9 w-auto" />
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
