"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export function Header() {
  const { user, ready, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="border-b border-red-100 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-sm font-semibold tracking-tight text-red-950"
        >
          Smart Todo
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-3 text-sm sm:gap-6">
          <Link
            href="/tasks"
            className="text-red-800/80 transition-colors hover:text-red-950"
          >
            Tasks
          </Link>
          {!ready ? (
            <span className="h-4 w-20 animate-pulse rounded bg-red-100" />
          ) : user ? (
            <>
              <span className="max-w-[140px] truncate text-red-950 sm:max-w-[200px]">
                Hi, <span className="font-medium">{user.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-red-200 px-3 py-1 text-xs font-medium text-red-800 transition-colors hover:bg-red-50"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-red-800/80 transition-colors hover:text-red-950"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-red-700"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
