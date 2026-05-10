import type { Task } from "@/types";
import { formatTaskDate } from "@/utils/formatTaskDate";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-start gap-3 rounded-lg border border-red-100 bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="mt-1 size-4 shrink-0 rounded border-red-300 text-red-600 focus:ring-red-500"
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      />
      <div className="min-w-0 flex-1 space-y-1">
        <span
          className={
            task.completed
              ? "block text-red-800/50 line-through"
              : "block text-red-950"
          }
        >
          {task.title}
        </span>
        <time
          className="block text-xs text-red-800/55"
          dateTime={task.createdAt}
        >
          {formatTaskDate(task.createdAt)}
        </time>
      </div>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        className="shrink-0 rounded-md p-1.5 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600"
        aria-label={`Delete task: ${task.title}`}
      >
        <TrashIcon />
      </button>
    </li>
  );
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}
