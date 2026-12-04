"use client";

import { useEffect, useSyncExternalStore } from "react";

type ThemePreference = "auto" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

const THEME_STORAGE_KEY = "arifi-library-theme";
const PREFERENCE_EVENT = "arifi-library-preference-change";
const THEME_EVENT = "arifi-library-theme-change";

const nextPreference: Record<ThemePreference, ThemePreference> = {
  auto: "light",
  light: "dark",
  dark: "auto"
};

const preferenceLabel: Record<ThemePreference, string> = {
  auto: "Otomatis",
  light: "Terang",
  dark: "Gelap"
};

function automaticTheme(): ResolvedTheme {
  const localHour = new Date().getHours();
  return localHour >= 18 || localHour < 6 ? "dark" : "light";
}

function getPreferenceSnapshot(): ThemePreference {
  const value = document.documentElement.dataset.themePreference;
  return value === "light" || value === "dark" ? value : "auto";
}

function getThemeSnapshot(): ResolvedTheme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribePreference(onChange: () => void) {
  window.addEventListener(PREFERENCE_EVENT, onChange);
  return () => window.removeEventListener(PREFERENCE_EVENT, onChange);
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

function applyPreference(preference: ThemePreference) {
  const resolvedTheme = preference === "auto" ? automaticTheme() : preference;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = preference;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    resolvedTheme === "dark" ? "#101512" : "#f5f6f3"
  );
  window.dispatchEvent(new Event(PREFERENCE_EVENT));
  window.dispatchEvent(new Event(THEME_EVENT));
}

function savePreference(preference: ThemePreference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Theme selection remains active for the current page session.
  }
  applyPreference(preference);
}

export function ThemeToggle() {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribePreference,
    getPreferenceSnapshot,
    () => "auto"
  );
  const resolvedTheme = useSyncExternalStore<ResolvedTheme>(
    subscribeTheme,
    getThemeSnapshot,
    () => "light"
  );

  useEffect(() => {
    const refreshAutomaticTheme = () => {
      if (getPreferenceSnapshot() === "auto") applyPreference("auto");
    };

    const interval = window.setInterval(refreshAutomaticTheme, 60_000);
    window.addEventListener("focus", refreshAutomaticTheme);
    document.addEventListener("visibilitychange", refreshAutomaticTheme);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshAutomaticTheme);
      document.removeEventListener("visibilitychange", refreshAutomaticTheme);
    };
  }, []);

  const cyclePreference = () => {
    savePreference(nextPreference[preference]);
  };

  const currentMode = resolvedTheme === "dark" ? "gelap" : "terang";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={cyclePreference}
      aria-label={`Tema ${preferenceLabel[preference]}, tampilan saat ini ${currentMode}. Ganti ke ${preferenceLabel[nextPreference[preference]]}.`}
      title={`Mode ${preferenceLabel[preference]} mengikuti waktu lokal perangkat · klik untuk mengganti mode`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {resolvedTheme === "dark" ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.7 8.7 0 1 0 20.2 15.2Z"/><path d="m16.8 3 .5 1.7L19 5.2l-1.7.5-.5 1.7-.5-1.7-1.7-.5 1.7-.5z"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        )}
      </span>
      <span className="theme-toggle-copy"><strong>{preference === "auto" ? "AUTO" : preference === "light" ? "TERANG" : "GELAP"}</strong><small>{preference === "auto" ? "Ikuti waktu" : "Mode manual"}</small></span>
    </button>
  );
}
