"use client";
import { useState, useEffect } from "react";
import { Todo, Category, Priority, SubTask } from "@/types/todo";

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("flowra-todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("flowra-todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (
    text: string,
    category: Category = "Personal",
    priority: Priority = "medium",
    deadline?: string
  ) => {
    const todo: Todo = {
      id: generateId(),
      text,
      done: false,
      category,
      priority,
      deadline,
      subtasks: [],
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [todo, ...prev]);
    return todo.id;
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const addSubtasks = (todoId: string, texts: string[]) => {
    const subtasks: SubTask[] = texts.map((text) => ({
      id: generateId(),
      text,
      done: false,
    }));
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todoId ? { ...t, subtasks: [...t.subtasks, ...subtasks] } : t
      )
    );
  };

  const toggleSubtask = (todoId: string, subtaskId: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todoId
          ? {
              ...t,
              subtasks: t.subtasks.map((s) =>
                s.id === subtaskId ? { ...s, done: !s.done } : s
              ),
            }
          : t
      )
    );
  };

  return { todos, addTodo, toggleTodo, deleteTodo, addSubtasks, toggleSubtask };
}