"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ThemeToggle() {
  const isHydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);

  function toggleTheme() {
    const root = document.documentElement;
    const current = root.dataset.theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;

    try {
      localStorage.setItem("profile-theme", next);
    } catch {
      // The active theme still works when browser storage is unavailable.
    }
  }

  return (
    <button disabled={!isHydrated} className="theme-toggle" type="button" onClick={toggleTheme}>
      <span className="light-action">☾ <span>Dark mode</span></span>
      <span className="dark-action">☀ <span>Light mode</span></span>
    </button>
  );
}
