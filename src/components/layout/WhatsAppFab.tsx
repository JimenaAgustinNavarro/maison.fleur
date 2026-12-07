"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export function WhatsAppFab() {
  const pathname = usePathname();
  const isProductDetail = pathname?.startsWith("/producto/") ?? false;
  const visibilityClass = isProductDetail ? "hidden md:flex" : "flex";

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className={`${visibilityClass} fixed bottom-6 right-5 md:right-6 z-40 w-14 h-14 rounded-full bg-primary-container hover:bg-primary text-on-primary shadow-[0_12px_28px_-4px_rgba(74,53,37,0.22)] items-center justify-center transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
}
