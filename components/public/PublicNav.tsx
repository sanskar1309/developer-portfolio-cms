"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/#projects", label: "Work"    },
  { href: "/#about",    label: "About"   },
  { href: "/blog",      label: "Blog", exact: true },
  { href: "/#contact",  label: "Contact" },
];

export function PublicNav() {
  const pathname = usePathname();
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-gray-900 hover:text-gray-500 dark:text-gray-50 dark:hover:text-gray-400 transition-colors"
        >
          {siteConfig.name}
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, exact }) => {
            const active = exact ? onBlog : false;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  active
                    ? "font-medium text-gray-900 dark:text-gray-50"
                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
