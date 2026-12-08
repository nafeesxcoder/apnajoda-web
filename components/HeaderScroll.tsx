"use client";

import { useEffect } from "react";

// The header bar shrinks while the visitor scrolls down and grows back when they scroll up.
// It only toggles .is-compact on the header; the look is in globals.css.
const SHRINK_AFTER = 120; // px scrolled before the bar starts to shrink
const TOP = 24; // near the top of the page the bar is always full size
const JITTER = 4; // ignore tiny moves so the bar does not flicker

export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;

      if (y <= TOP) {
        header.classList.remove("is-compact");
        lastY = y;
        return;
      }

      const dy = y - lastY;
      if (Math.abs(dy) < JITTER) return;
      lastY = y;

      if (dy > 0 && y > SHRINK_AFTER) {
        header.classList.add("is-compact");
      } else if (dy < 0) {
        header.classList.remove("is-compact");
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
