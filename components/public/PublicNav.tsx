"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/#about",   label: "About"   },
  { href: "/work",     label: "Work"    },
  { href: "/blog",     label: "Blog"    },
  { href: "/#contact", label: "Contact" },
];

function isActive(href: string, pathname: string) {
  if (href.startsWith("/#")) return false; // hash links are never "active"
  return pathname === href || pathname.startsWith(href + "/");
}

export function PublicNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
      <header className="pointer-events-auto w-full max-w-2xl rounded-full border border-white/20 dark:border-zinc-700/50 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/20">
        <div className="flex h-12 items-center px-4">

          {/* Left — Logo */}
          <div className="flex-1 flex items-center">
            <Link href="/" aria-label={siteConfig.name} className="shrink-0">
              <Image
                src="/mylogo.png"
                alt={siteConfig.name}
                width={36}
                height={36}
                className="rounded-sm object-contain dark:invert"
              />
            </Link>
          </div>

          {/* Center — Nav links (desktop only) */}
          <nav className="hidden sm:flex items-center gap-0.5">
            {navLinks.map(({ href, label }) => {
              const active = isActive(href, pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-full px-3 py-1 text-sm transition-colors ${
                    active
                      ? "font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right — Theme toggle + hamburger (mobile) */}
          <div className="flex-1 flex items-center justify-end gap-1">
            <ThemeToggle />
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex sm:hidden h-8 w-8 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:text-zinc-300 transition-colors"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <nav className="sm:hidden border-t border-zinc-200/60 dark:border-zinc-700/60 flex flex-col px-4 py-3 gap-0.5">
            {navLinks.map(({ href, label }) => {
              const active = isActive(href, pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-3 py-2 text-sm transition-colors ${
                    active
                      ? "font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
    </div>
  );
}
