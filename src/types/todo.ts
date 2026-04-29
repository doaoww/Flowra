export type Priority = "low" | "medium" | "high";
export type Category = "Work" | "Study" | "Personal";

export interface SubTask {
  id: string;
  text: string;
  done: boolean;
}

export interface Todo {
  id: string;
  text: string;
  done: boolean;
  category: Category;
  priority: Priority;
  deadline?: string;
  subtasks: SubTask[];
  createdAt: string;
}