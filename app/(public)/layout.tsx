import { PublicNav } from "@/components/public/PublicNav";
import { PublicFooter } from "@/components/public/PublicFooter";
import { PageLoader } from "@/components/public/PageLoader";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-zinc-50 dark:bg-zinc-950">
      <PageLoader />
      <PublicNav />
      <main className="flex-1 pt-20">{children}</main>
      <PublicFooter />
    </div>
  );
}
