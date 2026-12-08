"use client";

import { useEffect } from "react";

// The header dropdowns (Safety and the like) are <details> elements. A click on the trigger opens
// the card, a second click closes it, and a click anywhere else or Escape closes it too.
// Only one dropdown is open at a time. The look and the opening animation are in globals.css.
export default function NavMenus() {
  useEffect(() => {
    const menus = () => document.querySelectorAll<HTMLDetailsElement>(".bar details.nav-item");

    const closeAll = (except?: HTMLDetailsElement) => {
      menus().forEach((menu) => {
        if (menu !== except && menu.open) menu.open = false;
      });
    };

    // The toggle event does not bubble, so it is listened for in the capture phase.
    const onToggle = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLDetailsElement && target.open) closeAll(target);
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      menus().forEach((menu) => {
        if (menu.open && !menu.contains(target)) menu.open = false;
      });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };

    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
