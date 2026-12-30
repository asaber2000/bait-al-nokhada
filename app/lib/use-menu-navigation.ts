"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { withTrailingSlash } from "./href";

/**
 * Open state of the full-screen menu, and the props for the links inside it.
 *
 * Every page renders its own Navbar, so the menu goes away together with the page it was opened on,
 * in the same commit that shows the destination. A menu link therefore leaves the menu open: closing
 * it on click would uncover the current page for as long as the destination takes to load.
 */
export function useMenuNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isNavigating, startTransition] = useTransition();
  const navigating = useRef(false);

  const openMenu = useCallback(() => setMenuOpen(true), []);

  // ESC and the close button. Ignored while a destination is loading, because closing would
  // uncover the page the visitor has just left.
  const closeMenu = useCallback(() => {
    if (!navigating.current) setMenuOpen(false);
  }, []);

  // Still mounted after the navigation has finished: the page did not change, so close the menu.
  useEffect(() => {
    if (isNavigating || !navigating.current) return;
    navigating.current = false;
    setMenuOpen(false);
  }, [isNavigating]);

  const menuLink = (href: string) => ({
    href,
    // Not called for ctrl/cmd-click, which opens a new tab and leaves this page alone.
    onNavigate: (event: { preventDefault: () => void }) => {
      if (!navigating.current && href === withTrailingSlash(pathname || "/")) {
        setMenuOpen(false);
        return;
      }
      event.preventDefault();
      navigating.current = true;
      startTransition(() => router.push(href));
    },
  });

  return { menuOpen, openMenu, closeMenu, isNavigating, menuLink };
}
