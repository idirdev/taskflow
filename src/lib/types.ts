export type Priority = "low" | "medium" | "high" | "critical";

export type ColumnId = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  assignee: string;
  columnId: ColumnId;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  dueDate: string | null;
  order: number;
}

export interface Column {
  id: ColumnId;
  title: string;
  color: string;
  icon: string;
  tasks: Task[];
}

export interface Board {
  id: string;
  name: string;
  columns: Column[];
}

export interface Project {
  id: string;
  name: string;
  icon: string;
  taskCount: number;
  isActive: boolean;
}

export interface BoardState {
  columns: Column[];
  projects: Project[];
  activeProjectId: string;
  addTask: (
    task: Omit<Task, "id" | "createdAt" | "updatedAt" | "order">
  ) => void;
  moveTask: (taskId: string, fromColumn: ColumnId, toColumn: ColumnId) => void;
  deleteTask: (taskId: string, columnId: ColumnId) => void;
  updateTask: (
    taskId: string,
    columnId: ColumnId,
    updates: Partial<Task>
  ) => void;
  reorderTask: (
    columnId: ColumnId,
    oldIndex: number,
    newIndex: number
  ) => void;
  getTaskCount: () => number;
  getColumnTaskCount: (columnId: ColumnId) => number;
}
