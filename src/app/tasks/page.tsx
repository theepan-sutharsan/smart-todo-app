"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { TaskFilter } from "@/components/TaskFilter";
import { TaskItem } from "@/components/TaskItem";
import { useAuth } from "@/contexts/AuthContext";
import type { Task, TaskFilterValue } from "@/types";
import { getTasks, saveTasks } from "@/utils/localStorage";

export default function TasksPage() {
  const router = useRouter();
  const { user, ready, loginGuest } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilterValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [titleInput, setTitleInput] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      loginGuest();
      router.refresh();
      return;
    }
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydrate from localStorage after SSR */
    setTasks(getTasks(user.id));
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [ready, user, loginGuest, router]);

  useEffect(() => {
    if (!mounted) return;
    if (!user) return;
    saveTasks(tasks, user.id);
  }, [tasks, mounted, user]);

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks],
  );

  const visibleTasks = useMemo(() => {
    let list = tasks;
    if (filter === "pending") {
      list = list.filter((t) => !t.completed);
    } else if (filter === "completed") {
      list = list.filter((t) => t.completed);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((t) => t.title.toLowerCase().includes(q));
    }
    return [...list].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [tasks, filter, searchQuery]);

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    const title = titleInput.trim();
    if (!title) return;
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
    setTitleInput("");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }

  const emptyMessage =
    tasks.length === 0
      ? "No tasks yet. Add one below."
      : visibleTasks.length === 0
        ? searchQuery.trim()
          ? "No tasks match your search."
          : "No tasks match this filter."
        : null;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-red-950">
          Tasks
        </h1>
        <p className="text-sm text-red-900/65">
          Stored in this browser for{" "}
          {user ? (
            <span className="font-medium text-red-950">{user.name}</span>
          ) : (
            "…"
          )}{" "}
          ({mounted ? "ready" : "loading…"}).
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="task-search" className="sr-only">
          Search tasks
        </label>
        <input
          id="task-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks…"
          className="w-full rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm text-red-950 outline-none ring-red-400 focus:ring-2"
          autoComplete="off"
        />
      </div>

      <form
        onSubmit={addTask}
        className="flex flex-col gap-2 sm:flex-row sm:items-stretch"
      >
        <label htmlFor="new-task" className="sr-only">
          New task title
        </label>
        <input
          id="new-task"
          type="text"
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
          placeholder="Add a task…"
          className="min-h-11 flex-1 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm text-red-950 outline-none ring-red-400 focus:ring-2"
          autoComplete="off"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-xl bg-red-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
        >
          Add
        </button>
      </form>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <TaskFilter value={filter} onChange={setFilter} />
        {completedCount > 0 ? (
          <button
            type="button"
            onClick={clearCompleted}
            className="text-sm font-medium text-red-600 underline-offset-4 hover:underline"
          >
            Clear completed
          </button>
        ) : null}
      </div>

      {emptyMessage ? (
        <p className="rounded-xl border border-dashed border-red-200 bg-white/60 px-4 py-10 text-center text-sm text-red-800/60">
          {emptyMessage}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
