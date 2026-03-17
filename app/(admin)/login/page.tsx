import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 px-6">
      <div className="w-full max-w-sm space-y-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">Portfolio CMS</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Sign in to manage your content</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
