import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";

export function PublicFooter() {
  return (
    <footer className="border-t border-zinc-200/60 bg-zinc-50 dark:border-zinc-800/60 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-2 px-6 py-8">
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/mylogo.png"
            alt={siteConfig.name}
            width={22}
            height={22}
            className="rounded-sm object-contain opacity-60 group-hover:opacity-100 transition-opacity dark:invert"
          />
        </Link>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
