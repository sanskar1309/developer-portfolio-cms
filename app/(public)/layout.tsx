// Public site layout — wraps all public-facing pages with nav and footer.
// The homepage (/) also uses this layout via this route group.
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* TODO: <PublicNav /> */}
      <main className="flex-1">{children}</main>
      {/* TODO: <PublicFooter /> */}
    </div>
  );
}
