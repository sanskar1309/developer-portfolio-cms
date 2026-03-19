import { LogOut, Menu } from "lucide-react";
import { logout } from "@/actions/auth";
import { ThemeToggle } from "@/components/public/ThemeToggle";

interface AdminHeaderProps {
  email: string | null | undefined;
  onMenuToggle?: () => void;
}

export function AdminHeader({ email, onMenuToggle }: AdminHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 sm:px-6">
      {/* Hamburger — mobile only */}
      <button
        type="button"
        onClick={onMenuToggle}
        aria-label="Open menu"
        className="flex h-8 w-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400 transition-colors md:hidden"
      >
        <Menu size={18} />
      </button>

      {/* Spacer on desktop (sidebar occupies left side) */}
      <div className="hidden md:block" />

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <span className="hidden sm:block text-sm text-gray-500 dark:text-gray-400 max-w-40 truncate">
          {email}
        </span>
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </form>
      </div>
    </header>
  );
}
