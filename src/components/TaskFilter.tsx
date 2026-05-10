import type { TaskFilterValue } from "@/types";

type TaskFilterProps = {
  value: TaskFilterValue;
  onChange: (value: TaskFilterValue) => void;
};

const options: { value: TaskFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export function TaskFilter({ value, onChange }: TaskFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter tasks"
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={
            value === opt.value
              ? "rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white shadow-sm"
              : "rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-medium text-red-800/80 transition-colors hover:border-red-300 hover:bg-red-50"
          }
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
