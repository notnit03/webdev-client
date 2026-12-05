"use client";
import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";
import type { Todo } from "./client";
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [error, setError] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      setError("");
      await action();
    } catch {
      setError("Unable to reach the server");
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () =>
    run(async () => setTodos(await client.findCompletedTodos()));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo({ title, completed: false });
      setTodos([...todos, todo]);
    });
  const toggle = (todo: Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === todo._id ? saved : t)));
    });
  const rename = (todo: Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, title });
      setTodos(todos.map((t) => (t._id === todo._id ? saved : t)));
    });
  const remove = (todo: Todo) =>
    run(async () => {
      await client.deleteTodo(todo._id);
      setTodos(todos.filter((t) => t._id !== todo._id));
    });
  useEffect(() => {
    findAll();
  }, []);
  const button = "me-2 mb-2 rounded px-3 py-1.5 text-sm text-white";
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button type="button" onClick={findAll} className={`${button} bg-blue-600`}>
        Find all
      </button>
      <button type="button" onClick={findCompleted} className={`${button} bg-blue-600`}>
        Find completed
      </button>
      <button type="button" onClick={create} className={`${button} bg-green-600`}>
        Create
      </button>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-2 rounded border border-neutral-300 px-2 py-1"
      />
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <ul className="m-0 max-w-lg list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1"
          >
            <span className="flex items-center gap-2">
              <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
              <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            </span>
            <span className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => rename(todo)}
                className="rounded bg-yellow-400 px-2 py-0.5 text-sm"
              >
                Rename
              </button>
              <FaTrash onClick={() => remove(todo)} className="cursor-pointer text-red-600" />
            </span>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
