"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  getTasks,
  TASKS_UPDATED_EVENT,
} from "@/utils/localStorage";

const featureHighlights: { title: string; description: string }[] = [
  {
    title: "Full task management",
    description:
      "Add tasks, search instantly, filter All / Pending / Completed, mark complete, delete, and clear all finished work — all on /tasks.",
  },
  {
    title: "Live stats & progress",
    description:
      "This dashboard shows totals and a completion bar that updates whenever your task list changes.",
  },
  {
    title: "Saved in your browser",
    description:
      "Tasks persist with localStorage — no server required for your list.",
  },
  {
    title: "Optional accounts",
    description:
      "Sign up or log in for a named welcome in the header; auth pages use a focused layout without site chrome.",
  },
];

export function HomeDashboard() {
  const { user } = useAuth();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const sync = () => setTick((t) => t + 1);
    window.addEventListener(TASKS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(TASKS_UPDATED_EVENT, sync);
  }, []);

  const stats = useMemo(() => {
    void tick;
    const scopeId = user?.id ?? "guest";
    const tasks = getTasks(scopeId);
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const pct =
      total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, pending, completed, pct };
  }, [tick, user?.id]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-red-950 sm:text-4xl">
          Smart Todo
        </h1>
        <p className="max-w-xl text-red-900/70">
          Your dashboard: progress, counts, and what this app can do. Manage
          tasks on the tasks page.
        </p>
        <Link
          href="/tasks"
          className="inline-flex rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
        >
          Go to tasks
        </Link>
      </div>

      <section
        aria-labelledby="progress-heading"
        className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-6"
      >
        <h2
          id="progress-heading"
          className="text-sm font-medium text-red-950"
        >
          Progress
        </h2>
        <div className="mt-3 flex items-center gap-4">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-red-100">
            <div
              className="h-full rounded-full bg-red-500 transition-[width] duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
          <span className="tabular-nums text-sm font-semibold text-red-950">
            {stats.pct}%
          </span>
        </div>
        <p className="mt-2 text-xs text-red-800/60">
          {stats.total === 0
            ? "Add tasks to see your completion rate."
            : `${stats.completed} of ${stats.total} tasks completed.`}
        </p>
      </section>

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Task statistics
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Pending" value={stats.pending} />
          <StatCard label="Completed" value={stats.completed} />
        </div>
      </section>

      <section aria-labelledby="features-heading">
        <h2
          id="features-heading"
          className="text-lg font-semibold tracking-tight text-red-950"
        >
          Feature highlights
        </h2>
        <ul className="mt-4 grid list-none gap-3 sm:grid-cols-2">
          {featureHighlights.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:p-5"
            >
              <h3 className="text-sm font-semibold text-red-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-red-900/70">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-white p-5 text-center shadow-sm sm:p-6">
      <p className="text-xs font-medium uppercase tracking-wide text-red-800/60">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-red-950">
        {value}
      </p>
    </div>
  );
}
