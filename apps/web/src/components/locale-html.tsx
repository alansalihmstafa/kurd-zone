"use client";
import { useEffect } from "react";
import { useApp } from "@/lib/store";
import { isRTL } from "@/lib/i18n";

export function LocaleHtml() {
  const locale = useApp((s) => s.locale);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? "rtl" : "ltr";
  }, [locale]);
  return null;
}
