"use client";
import { useEffect } from "react";

declare global { interface Window { dataLayer: Record<string, unknown>[] } }

export default function ClickTracking() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      window.dataLayer = window.dataLayer || [];
      if (href.includes("wa.me")) window.dataLayer.push({ event: "whatsapp_click", link_url: href, page_path: location.pathname });
      else if (href.startsWith("mailto:")) window.dataLayer.push({ event: "email_click", page_path: location.pathname });
      else if (href.includes("#contact") || href === "/contact") window.dataLayer.push({ event: "contact_click", page_path: location.pathname });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);
  return null;
}
