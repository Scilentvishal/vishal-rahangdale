"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, MOBILE_JOURNEY_QUERY } from "./chapters";

export function Journey() {
  const surface = useRef<HTMLDivElement>(null);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(0);
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id)!);
    const mobile = matchMedia(MOBILE_JOURNEY_QUERY);
    const track = () => {
      const line = mobile.matches ? Math.min(innerHeight * 0.23, 125) : innerHeight * 0.48;
      const index = sections.findLastIndex((section) => section.getBoundingClientRect().top <= line);
      setActive(Math.max(0, index));
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    const mount = surface.current;
    if (!enabled || !mount) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import("./renderer").then(({ mountJourney }) => {
      if (!cancelled) dispose = mountJourney(mount, () => setUnavailable(true));
    }).catch((error: unknown) => {
      if (cancelled) return;
      console.warn("3D journey unavailable", error);
      setUnavailable(true);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [enabled]);

  return (
    <>
      <div className="journey-surface" ref={surface} data-chapter={chapters[active].id} aria-hidden="true" />
      <div className="journey-controls">
        <nav className="desktop-chapters" aria-label="Journey chapters">
          <ol>
            {chapters.map(({ id, label }, index) => (
              <li key={id}><a href={`#${id}`} aria-current={active === index ? "location" : undefined}>{label}</a></li>
            ))}
          </ol>
        </nav>
        <details className="mobile-chapters" ref={mobileMenu} onKeyDown={(event) => {
          if (event.key !== "Escape" || !mobileMenu.current?.open) return;
          mobileMenu.current.open = false;
          mobileMenu.current.querySelector("summary")?.focus();
        }}>
          <summary aria-label={`Chapters, current: ${chapters[active].label}`}>Chapters <span aria-hidden="true">⌃</span></summary>
          <nav aria-label="Journey chapters">
            <ol>
              {chapters.map(({ id, label }, index) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === index ? "location" : undefined}
                    onClick={() => {
                      if (!mobileMenu.current) return;
                      mobileMenu.current.open = false;
                      document.getElementById(id)?.focus({ preventScroll: true });
                    }}>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
        {enabled !== null && !unavailable && (
          <button type="button" aria-pressed={enabled} onClick={() => setEnabled(!enabled)}>3D scene</button>
        )}
      </div>
    </>
  );
}
