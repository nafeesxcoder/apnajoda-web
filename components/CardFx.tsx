"use client";

import { useEffect } from "react";

// Pointer effects for the home cards. Cards marked data-fx="spot" get a spotlight that follows the
// pointer; data-fx="tilt" cards also lean toward it. Both read --mx/--my (px inside the card) and
// --rx/--ry (degrees). Only runs with a mouse or pen, so touch screens keep the plain card.
export default function CardFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let latest: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!latest) return;
      const el = (latest.target as Element).closest<HTMLElement>("[data-fx]");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = latest.clientX - rect.left;
      const y = latest.clientY - rect.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.dataset.fx === "tilt" && rect.width > 0 && rect.height > 0) {
        el.style.setProperty("--ry", `${((x / rect.width - 0.5) * 12).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y / rect.height) * 10).toFixed(2)}deg`);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      latest = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Leaving a tilt card: let it settle back flat.
    const onOut = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const el = event.target.closest<HTMLElement>('[data-fx="tilt"]');
      if (el && !el.contains(event.relatedTarget as Node | null)) {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
