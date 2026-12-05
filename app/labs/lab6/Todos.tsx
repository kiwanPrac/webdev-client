"use client";

import { useState } from "react";
import axios from "axios";

const TODOS_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER}/lab6/todos`;

type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const findAllTodos = async () => {
    const { data } = await axios.get(TODOS_API);
    setTodos(data);
  };

  const findCompletedTodos = async () => {
    const { data } = await axios.get(
      `${TODOS_API}?completed=true`
    );
    setTodos(data);
  };

  const createTodo = async () => {
    if (!title.trim()) return;

    await axios.post(TODOS_API, {
      title,
      completed: false,
    });

    setTitle("");
    await findAllTodos();
  };

  const updateTodo = async (todo: Todo) => {
    await axios.put(`${TODOS_API}/${todo._id}`, todo);
    await findAllTodos();
  };

  const deleteTodo = async (id: string) => {
    await axios.delete(`${TODOS_API}/${id}`);
    await findAllTodos();
  };

  return (
    <div>
      <h3>Lab 6 todos (Mongoose CRUD)</h3>

      <button
        className="btn btn-primary me-2"
        onClick={findAllTodos}
      >
        Find all
      </button>

      <button
        className="btn btn-primary me-2"
        onClick={findCompletedTodos}
      >
        Find completed
      </button>

      <div className="d-flex gap-2 my-3">
        <input
          className="form-control"
          placeholder="Todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={createTodo}
        >
          Create
        </button>
      </div>

      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="list-group-item d-flex align-items-center gap-2"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                updateTodo({
                  ...todo,
                  completed: !todo.completed,
                })
              }
            />

            <input
              className="form-control"
              value={todo.title}
              onChange={(e) =>
                setTodos(
                  todos.map((t) =>
                    t._id === todo._id
                      ? { ...t, title: e.target.value }
                      : t
                  )
                )
              }
            />

            <button
              className="btn btn-warning"
              onClick={() => updateTodo(todo)}
            >
              Update
            </button>

            <button
              className="btn btn-danger"
              onClick={() => deleteTodo(todo._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}