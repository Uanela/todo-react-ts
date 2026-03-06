import type { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

export function TodoItem({ todo, onToggle, onRemove }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-cyan-500/20 bg-slate-900 px-4 py-3">
      <span
        className={`flex-1 font-mono text-sm ${todo.completed ? "text-slate-500 line-through" : "text-slate-200"}`}
      >
        {todo.text}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(todo.id)}
          className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
            todo.completed
              ? "bg-slate-500/20 text-slate-500 hover:bg-slate-500/30"
              : "bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20"
          }`}
        >
          {todo.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onRemove(todo.id)}
          className="rounded bg-red-400/10 px-3 py-1 text-xs font-semibold text-red-400 transition-colors hover:bg-red-400/20"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
