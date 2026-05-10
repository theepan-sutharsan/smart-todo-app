import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div
        className="mb-6 flex size-20 items-center justify-center rounded-2xl border border-red-100 bg-white text-4xl font-bold text-red-300 shadow-sm"
        aria-hidden
      >
        404
      </div>
      <p className="text-sm font-medium uppercase tracking-wider text-red-800/60">
        Not found
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-red-950 sm:text-3xl">
        This page does not exist
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-red-900/70">
        The URL may be mistyped, or the page was moved. Head back home and keep
        organizing your tasks.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
      >
        Back home
      </Link>
    </main>
  );
}
