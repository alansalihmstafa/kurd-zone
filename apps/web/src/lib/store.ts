"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "./i18n";

interface AppState {
  locale: Locale;
  city: string; // city slug
  token: string | null;
  user: any | null;
  setLocale: (l: Locale) => void;
  setCity: (c: string) => void;
  setAuth: (t: string | null, u: any | null) => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      locale: "ckb",
      city: "erbil",
      token: null,
      user: null,
      setLocale: (locale) => set({ locale }),
      setCity: (city) => set({ city }),
      setAuth: (token, user) => set({ token, user }),
    }),
    { name: "kurdzone" }
  )
);
