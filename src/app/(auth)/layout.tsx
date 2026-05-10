/**
 * Route group `(auth)` — parentheses exclude this segment from the URL.
 * URLs remain `/login` and `/signup` while this layout wraps auth pages only.
 * Combined with `AppShell`, login/signup render without the global Header/Footer.
 */
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-6 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-8">
        {children}
      </div>
    </div>
  );
}
