"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/Icons";

// Floating WhatsApp button. Hidden on tour pages, which have their own booking bar.
export default function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.startsWith("/tours/")) return null;
  return (
    <a
      href="/contact#enquire"
      aria-label="Send Frank an enquiry"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1DA851]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
