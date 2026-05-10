"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HomeDashboard } from "@/components/HomeDashboard";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const router = useRouter();
  const { user, ready, loginGuest } = useAuth();

  if (!ready) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <div className="h-8 w-44 animate-pulse rounded bg-red-100" />
          <div className="h-4 w-72 animate-pulse rounded bg-red-100" />
        </div>
        <div className="h-40 w-full animate-pulse rounded-2xl bg-red-50" />
      </div>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-red-950 sm:text-4xl">
            Smart Todo
          </h1>
          <p className="max-w-xl text-red-900/70">
            Log in to see your dashboard, or continue as a guest. Each account
            (including guest sessions) stores its own tasks in this browser.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-red-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-red-200 bg-white px-5 text-sm font-medium text-red-900 shadow-sm transition-colors hover:bg-red-50"
          >
            Sign up
          </Link>
          <button
            type="button"
            onClick={() => {
              loginGuest();
              router.refresh();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-red-200 bg-white px-5 text-sm font-medium text-red-900 shadow-sm transition-colors hover:bg-red-50"
          >
            Continue as guest
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <HomeDashboard />
    </div>
  );
}
