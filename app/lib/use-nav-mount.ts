"use client";

import { useLayoutEffect } from "react";

/**
 * Every page renders its own Navbar, so a client-side navigation mounts a new header while <html>
 * still holds the previous page's scroll state. Pause the header transitions until the scroll
 * reset has been applied, so the new header appears in its final state instead of animating to it.
 *
 * On a full page load `data-nav-ready` is not set yet and nav-scroll-script.ts is in charge.
 */
export function useNavMount() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-nav-ready")) return;

    root.removeAttribute("data-nav-ready");
    const restore = () => root.setAttribute("data-nav-ready", "");
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(restore);
    });

    return () => {
      cancelAnimationFrame(frame);
      restore();
    };
  }, []);
}
