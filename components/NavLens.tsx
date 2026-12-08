"use client";

import { useEffect } from "react";

// Drives the liquid glass lens in the site header. The lens is a span inside the nav (see layout.tsx).
// It glides to the link under the mouse or keyboard focus, squishes when a link is pressed,
// and fades out when the mouse leaves or a touch ends.
export default function NavLens() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".bar nav");
    const lens = nav?.querySelector<HTMLElement>(".nav-lens");
    if (!nav || !lens) return;

    let current: HTMLElement | null = null;
    let hideTimer = 0;

    const linkFrom = (target: EventTarget | null) => {
      // A dropdown's trigger is a <summary>, so the lens follows it too.
      const link = target instanceof Element ? target.closest<HTMLElement>("a, summary") : null;
      return link && nav.contains(link) ? link : null;
    };

    // Measure the link relative to the nav, which is the lens's containing block.
    // The bar can be scaled down while the page scrolls, so the measurements are divided by that scale.
    const place = (link: HTMLElement) => {
      const navBox = nav.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      const scale = nav.offsetWidth ? navBox.width / nav.offsetWidth : 1;
      lens.style.setProperty("--x", `${(box.left - navBox.left) / scale}px`);
      lens.style.setProperty("--y", `${(box.top - navBox.top) / scale}px`);
      lens.style.setProperty("--w", `${box.width / scale}px`);
      lens.style.setProperty("--h", `${box.height / scale}px`);
    };

    const show = (link: HTMLElement) => {
      window.clearTimeout(hideTimer);
      current = link;
      place(link);
      lens.classList.add("is-on");
    };

    const hide = (delay = 120) => {
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        current = null;
        lens.classList.remove("is-on");
      }, delay);
    };

    const press = (link: HTMLElement) => {
      show(link);
      // Remove and re-add the class so the squish plays again on every press.
      lens.classList.remove("is-press");
      void lens.offsetWidth;
      lens.classList.add("is-press");
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const link = linkFrom(event.target);
      if (link) show(link);
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hide();
    };
    const onPointerDown = (event: PointerEvent) => {
      const link = linkFrom(event.target);
      if (link) press(link);
    };
    const onPointerUp = (event: PointerEvent) => {
      // On a touch screen the drop stays for a moment after the tap, then fades.
      if (event.pointerType !== "mouse") hide(350);
    };
    const onFocusIn = (event: FocusEvent) => {
      const link = linkFrom(event.target);
      if (link) show(link);
    };
    const onFocusOut = () => hide();
    const onAnimationEnd = () => lens.classList.remove("is-press");
    const onResize = () => {
      if (current && lens.classList.contains("is-on")) place(current);
    };
    // When the bar finishes shrinking or growing, the lens moves to the link's new place.
    const bar = nav.closest<HTMLElement>(".bar");
    const onBarTransitionEnd = (event: TransitionEvent) => {
      if (event.target === bar && current && lens.classList.contains("is-on")) place(current);
    };

    nav.addEventListener("pointerover", onPointerOver);
    nav.addEventListener("pointerleave", onPointerLeave);
    nav.addEventListener("pointerdown", onPointerDown);
    nav.addEventListener("pointerup", onPointerUp);
    nav.addEventListener("focusin", onFocusIn);
    nav.addEventListener("focusout", onFocusOut);
    lens.addEventListener("animationend", onAnimationEnd);
    window.addEventListener("resize", onResize);
    bar?.addEventListener("transitionend", onBarTransitionEnd);

    return () => {
      bar?.removeEventListener("transitionend", onBarTransitionEnd);
      window.clearTimeout(hideTimer);
      nav.removeEventListener("pointerover", onPointerOver);
      nav.removeEventListener("pointerleave", onPointerLeave);
      nav.removeEventListener("pointerdown", onPointerDown);
      nav.removeEventListener("pointerup", onPointerUp);
      nav.removeEventListener("focusin", onFocusIn);
      nav.removeEventListener("focusout", onFocusOut);
      lens.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}
