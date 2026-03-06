export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export type NewTodo = Omit<Todo, "id" | "completed">;
