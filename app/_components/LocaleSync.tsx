"use client";
import { useEffect } from "react";

export function LocaleSync({ lang, dir, sansFamily, serifFamily }: { lang: string; dir: "ltr" | "rtl"; sansFamily: string; serifFamily: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.style.setProperty("--font-sans", sansFamily);
    document.body.style.setProperty("--font-serif", serifFamily);
  }, [lang, dir, sansFamily, serifFamily]);
  return null;
}
