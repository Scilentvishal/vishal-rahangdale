"use client";

import { useEffect, useRef } from "react";

export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (buttonRef.current) buttonRef.current.disabled = false;
  }, []);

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
    <button ref={buttonRef} disabled className="theme-toggle" type="button" onClick={toggleTheme}>
      <span className="light-action">☾ <span>Dark mode</span></span>
      <span className="dark-action">☀ <span>Light mode</span></span>
    </button>
  );
}
