"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useShell } from "./ShellProvider";

type SidebarLinkProps = {
  href: string;
  children: React.ReactNode;
};

function isLinkActive(
  href: string,
  pathname: string,
  searchParams: URLSearchParams,
): boolean {
  const [path, query = ""] = href.split("?");
  if (pathname !== path) return false;
  if (!query) return false;

  const expected = new URLSearchParams(query);
  for (const [key, value] of expected.entries()) {
    if (key === "name") continue;
    if (searchParams.get(key) !== value) return false;
  }
  return true;
}

export function SidebarLink({ href, children }: SidebarLinkProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { closeMenu } = useShell();
  const active = isLinkActive(href, pathname, searchParams);

  return (
    <Link
      href={href}
      onClick={closeMenu}
      aria-current={active ? "page" : undefined}
      className={
        active
          ? "font-bold text-on-background"
          : "text-on-surface-variant transition-colors hover:text-on-background focus-visible:text-on-background"
      }
    >
      {children}
    </Link>
  );
}
