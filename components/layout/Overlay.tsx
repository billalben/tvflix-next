"use client";

import { useShell } from "./ShellProvider";

export function Overlay() {
  const { menuOpen, closeMenu } = useShell();

  return (
    <div
      role="presentation"
      aria-hidden={!menuOpen}
      onClick={closeMenu}
      className={`fixed top-(--header-height) right-0 bottom-0 left-0 z-3 bg-background transition-opacity duration-250 lg:hidden ${
        menuOpen
          ? "pointer-events-auto opacity-50"
          : "pointer-events-none opacity-0"
      }`}
    />
  );
}
