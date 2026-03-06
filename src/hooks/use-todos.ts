import { useState } from "react";
import type { Todo, NewTodo } from "../types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const add = (data: NewTodo): void => {
    const newTodo: Todo = {
      ...data,
      id: Date.now(),
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggle = (id: number): void => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const remove = (id: number): void => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return { todos, add, toggle, remove };
}
