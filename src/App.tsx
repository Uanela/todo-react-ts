import { useState } from "react";
import { useTodos } from "./hooks/use-todos";
import { TodoItem } from "./components/todo-item";

export default function App() {
  const { todos, add, toggle, remove } = useTodos();
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: React.ChangeEvent): void => {
    e.preventDefault();
    if (text.trim()) {
      add({ text });
      setText("");
    }
  };

  const completed = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12">
      <div className="mx-auto w-full max-w-lg">
        <div className="mb-8 text-right">
          <span className="text-xs font-bold text-fuchsia-500">CURSO: </span>
          <span className="text-xs font-bold text-slate-200">TYPESCRIPT</span>
        </div>

        <h1 className="mb-2 text-center text-3xl font-bold text-cyan-500">
          Todo List
        </h1>
        <p className="mb-8 text-center text-sm text-slate-500">
          {todos.length === 0
            ? "No tasks yet"
            : `${completed} of ${todos.length} completed`}
        </p>

        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="New task..."
            className="flex-1 rounded-lg border border-cyan-500/30 bg-slate-900 px-4 py-2 font-mono text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors focus:border-cyan-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-400"
          >
            Add
          </button>
        </form>

        <div className="flex flex-col gap-2">
          {todos.length === 0 ? (
            <p className="py-8 text-center font-mono text-sm text-slate-500">
              // no tasks yet
            </p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggle}
                onRemove={remove}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
