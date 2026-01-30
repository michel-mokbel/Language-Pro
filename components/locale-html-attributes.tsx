"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const RTL_LOCALES = new Set(["ar"]);

export function LocaleHtmlAttributes() {
  const pathname = usePathname();
  useEffect(() => {
    const segment = pathname?.split("/")[1];
    const locale = segment && (segment === "en" || segment === "ar") ? segment : "en";
    const dir = RTL_LOCALES.has(locale) ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [pathname]);
  return null;
}
