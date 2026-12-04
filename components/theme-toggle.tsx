"use client";

import { useEffect, useState } from "react";

type ThemePreference = "auto" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

const THEME_STORAGE_KEY = "arifi-library-theme";

function automaticTheme(): ResolvedTheme {
  const localHour = new Date().getHours();
  return localHour >= 18 || localHour < 6 ? "dark" : "light";
}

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

export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>("auto");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark" || stored === "auto") {
        setPreference(stored);
      }
    } catch {
      // The automatic time-based mode remains available when storage is blocked.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const applyTheme = () => {
      const resolved = preference === "auto" ? automaticTheme() : preference;
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.themePreference = preference;
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        resolved === "dark" ? "#101512" : "#f5f6f3"
      );
      setResolvedTheme(resolved);
    };

    applyTheme();
    const interval = window.setInterval(applyTheme, 60_000);
    window.addEventListener("focus", applyTheme);
    document.addEventListener("visibilitychange", applyTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Theme still works for this page session without persistent storage.
    }

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", applyTheme);
      document.removeEventListener("visibilitychange", applyTheme);
    };
  }, [preference, ready]);

  const cyclePreference = () => setPreference((current) => nextPreference[current]);
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "waktu lokal perangkat";
  const currentMode = resolvedTheme === "dark" ? "gelap" : "terang";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={cyclePreference}
      aria-label={`Tema ${preferenceLabel[preference]}, tampilan saat ini ${currentMode}. Ganti ke ${preferenceLabel[nextPreference[preference]]}.`}
      title={`Mode ${preferenceLabel[preference]} · ${timezone} · klik untuk mengganti mode`}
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
