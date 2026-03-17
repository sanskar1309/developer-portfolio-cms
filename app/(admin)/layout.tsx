// Admin layout — applies to /login and /admin/* routes.
// Renders children without the public nav/footer.
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
