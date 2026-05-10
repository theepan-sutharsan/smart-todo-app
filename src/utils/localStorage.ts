import type { Task } from "@/types";

export const TASKS_UPDATED_EVENT = "smart_todo_tasks_updated";

const LEGACY_TASKS_KEY = "smart_todo_v1_tasks";
const TASKS_KEY_PREFIX = "smart_todo_v1_tasks:";

function isTaskArray(value: unknown): value is Task[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof (item as Task).id === "string" &&
      typeof (item as Task).title === "string" &&
      typeof (item as Task).completed === "boolean" &&
      typeof (item as Task).createdAt === "string",
  );
}

function tasksKey(scopeId: string) {
  return `${TASKS_KEY_PREFIX}${scopeId}`;
}

function readTasksFromKey(key: string): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return isTaskArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Tasks are stored per session (user or guest) under `smart_todo_v1_tasks:<scopeId>`.
 * The old global key `smart_todo_v1_tasks` is treated as legacy and is migrated
 * into the current scope on first read when present.
 */
export function getTasks(scopeId = "guest"): Task[] {
  if (typeof window === "undefined") return [];
  const key = tasksKey(scopeId);
  const scoped = readTasksFromKey(key);
  if (scoped.length > 0) return scoped;

  // One-time migration from legacy global key if present.
  const legacy = readTasksFromKey(LEGACY_TASKS_KEY);
  if (legacy.length > 0) {
    saveTasks(legacy, scopeId);
    try {
      window.localStorage.removeItem(LEGACY_TASKS_KEY);
    } catch {
      // ignore
    }
    return legacy;
  }

  return [];
}

export function saveTasks(tasks: Task[], scopeId = "guest"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(tasksKey(scopeId), JSON.stringify(tasks));
    window.dispatchEvent(new Event(TASKS_UPDATED_EVENT));
  } catch {
    // ignore quota / private mode errors
  }
}
