"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getTranslation, type TranslationKey } from "./translations";

interface AppSettings {
  language: string;
  dateFormat: string;
  t: (key: TranslationKey) => string;
  theme: string;
  customPrimary: string;
  customBackground: string;
  setLanguage: (lang: string) => Promise<void>;
  setDateFormat: (fmt: string) => Promise<void>;
  setTheme: (theme: string) => Promise<void>;
  setCustomColors: (primary: string, bg: string) => Promise<void>;
  loaded: boolean;
}

const defaults: AppSettings = {
  language: "en-US",
  dateFormat: "MM/DD/YYYY",
  t: (key) => key as string,
  theme: "light",
  customPrimary: "#3B82F6",
  customBackground: "#F8FAFC",
  setLanguage: async () => {},
  setDateFormat: async () => {},
  setTheme: async () => {},
  setCustomColors: async () => {},
  loaded: false,
};

const AppSettingsContext = createContext<AppSettings>(defaults);

export function useAppSettings() {
  return useContext(AppSettingsContext);
}

function applyThemeToDOM(
  theme: string,
  customPrimary: string,
  customBackground: string
) {
  if (typeof window === "undefined") return;
  const html = document.documentElement;
  html.classList.remove("dark", "light", "custom");

  if (theme === "system") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    html.classList.add(prefersDark ? "dark" : "light");
  } else {
    html.classList.add(theme);
  }

  if (theme === "custom") {
    html.style.setProperty("--custom-primary", customPrimary);
    html.style.setProperty("--custom-bg", customBackground);
    html.style.setProperty("--custom-primary-hover", customPrimary);
  } else {
    html.style.removeProperty("--custom-primary");
    html.style.removeProperty("--custom-bg");
  }
}

async function patchSettings(data: Record<string, string | boolean>) {
  await fetch("/api/users/settings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function AppSettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState("en-US");
  const [dateFormat, setDateFormatState] = useState("MM/DD/YYYY");
  const [theme, setThemeState] = useState("light");
  const [customPrimary, setCustomPrimaryState] = useState("#3B82F6");
  const [customBackground, setCustomBackgroundState] = useState("#F8FAFC");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/users/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => {
        if (s) {
          const lang = s.language ?? "en-US";
          const t = s.theme ?? "light";
          const cp = s.customPrimary ?? "#3B82F6";
          const cb = s.customBackground ?? "#F8FAFC";
          setLanguageState(lang);
          setDateFormatState(s.dateFormat ?? "MM/DD/YYYY");
          setThemeState(t);
          setCustomPrimaryState(cp);
          setCustomBackgroundState(cb);
          applyThemeToDOM(t, cp, cb);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const translations = getTranslation(language);
  const t = (key: TranslationKey): string => (translations[key] as string) ?? (key as string);

  async function setLanguage(lang: string) {
    setLanguageState(lang);
    await patchSettings({ language: lang });
  }

  async function setDateFormat(fmt: string) {
    setDateFormatState(fmt);
    await patchSettings({ dateFormat: fmt });
  }

  async function setTheme(newTheme: string) {
    setThemeState(newTheme);
    applyThemeToDOM(newTheme, customPrimary, customBackground);
    await patchSettings({ theme: newTheme });
  }

  async function setCustomColors(primary: string, bg: string) {
    setCustomPrimaryState(primary);
    setCustomBackgroundState(bg);
    if (typeof window !== "undefined") {
      document.documentElement.style.setProperty("--custom-primary", primary);
      document.documentElement.style.setProperty("--custom-bg", bg);
    }
    await patchSettings({ customPrimary: primary, customBackground: bg });
  }

  return (
    <AppSettingsContext.Provider
      value={{
        language,
        dateFormat,
        t,
        theme,
        customPrimary,
        customBackground,
        setLanguage,
        setDateFormat,
        setTheme,
        setCustomColors,
        loaded,
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}
