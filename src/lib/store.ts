import { create } from "zustand";
import type { BoardState, Column, ColumnId, Task } from "./types";
import { generateId } from "@/utils/helpers";

const defaultColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "#3b82f6",
    icon: "📋",
    tasks: [
      {
        id: "task-1",
        title: "Design system architecture",
        description:
          "Create the overall architecture diagram and document the key design decisions for the project.",
        priority: "high",
        assignee: "Alex",
        columnId: "todo",
        tags: ["design", "architecture"],
        createdAt: "2025-09-28T10:00:00Z",
        updatedAt: "2025-09-28T10:00:00Z",
        dueDate: "2025-10-15T00:00:00Z",
        order: 0,
      },
      {
        id: "task-2",
        title: "Set up CI/CD pipeline",
        description:
          "Configure GitHub Actions for automated testing and deployment to staging and production environments.",
        priority: "medium",
        assignee: "Jordan",
        columnId: "todo",
        tags: ["devops", "automation"],
        createdAt: "2025-09-29T14:30:00Z",
        updatedAt: "2025-09-29T14:30:00Z",
        dueDate: "2025-10-20T00:00:00Z",
        order: 1,
      },
      {
        id: "task-3",
        title: "Write API documentation",
        description:
          "Document all REST endpoints with request/response examples using OpenAPI specification.",
        priority: "low",
        assignee: "Sam",
        columnId: "todo",
        tags: ["docs", "api"],
        createdAt: "2025-09-30T09:15:00Z",
        updatedAt: "2025-09-30T09:15:00Z",
        dueDate: null,
        order: 2,
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#f59e0b",
    icon: "🔄",
    tasks: [
      {
        id: "task-4",
        title: "Implement authentication flow",
        description:
          "Build login, registration, and password reset flows with JWT token management and refresh rotation.",
        priority: "critical",
        assignee: "Alex",
        columnId: "in-progress",
        tags: ["auth", "security"],
        createdAt: "2025-09-27T11:00:00Z",
        updatedAt: "2025-10-01T08:45:00Z",
        dueDate: "2025-10-10T00:00:00Z",
        order: 0,
      },
      {
        id: "task-5",
        title: "Build dashboard components",
        description:
          "Create reusable chart components, stat cards, and data tables for the analytics dashboard.",
        priority: "medium",
        assignee: "Casey",
        columnId: "in-progress",
        tags: ["frontend", "ui"],
        createdAt: "2025-09-28T16:20:00Z",
        updatedAt: "2025-10-02T10:00:00Z",
        dueDate: "2025-10-12T00:00:00Z",
        order: 1,
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "#22c55e",
    icon: "✅",
    tasks: [
      {
        id: "task-6",
        title: "Project scaffolding",
        description:
          "Initialize the Next.js project with TypeScript, Tailwind CSS, and configure the development environment.",
        priority: "high",
        assignee: "Jordan",
        columnId: "done",
        tags: ["setup", "config"],
        createdAt: "2025-09-25T09:00:00Z",
        updatedAt: "2025-09-26T17:30:00Z",
        dueDate: "2025-09-26T00:00:00Z",
        order: 0,
      },
      {
        id: "task-7",
        title: "Database schema design",
        description:
          "Design and implement the PostgreSQL database schema with all required tables, indexes, and constraints.",
        priority: "high",
        assignee: "Sam",
        columnId: "done",
        tags: ["database", "backend"],
        createdAt: "2025-09-26T10:00:00Z",
        updatedAt: "2025-09-28T15:00:00Z",
        dueDate: "2025-09-28T00:00:00Z",
        order: 1,
      },
    ],
  },
];

const defaultProjects = [
  { id: "proj-1", name: "TaskFlow App", icon: "📋", taskCount: 7, isActive: true },
  { id: "proj-2", name: "Marketing Site", icon: "🌐", taskCount: 3, isActive: false },
  { id: "proj-3", name: "Mobile App", icon: "📱", taskCount: 5, isActive: false },
];

export const useBoardStore = create<BoardState>((set, get) => ({
  columns: defaultColumns,
  projects: defaultProjects,
  activeProjectId: "proj-1",

  addTask: (taskData) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      order: 0,
    };

    set((state) => ({
      columns: state.columns.map((column) => {
        if (column.id === taskData.columnId) {
          const updatedTasks = [newTask, ...column.tasks].map((t, i) => ({
            ...t,
            order: i,
          }));
          return { ...column, tasks: updatedTasks };
        }
        return column;
      }),
    }));
  },

  moveTask: (taskId, fromColumn, toColumn) => {
    if (fromColumn === toColumn) return;

    const state = get();
    const sourceColumn = state.columns.find((c) => c.id === fromColumn);
    if (!sourceColumn) return;

    const task = sourceColumn.tasks.find((t) => t.id === taskId);
    if (!task) return;

    const movedTask: Task = {
      ...task,
      columnId: toColumn,
      updatedAt: new Date().toISOString(),
    };

    set((state) => ({
      columns: state.columns.map((column) => {
        if (column.id === fromColumn) {
          const filtered = column.tasks
            .filter((t) => t.id !== taskId)
            .map((t, i) => ({ ...t, order: i }));
          return { ...column, tasks: filtered };
        }
        if (column.id === toColumn) {
          const updated = [movedTask, ...column.tasks].map((t, i) => ({
            ...t,
            order: i,
          }));
          return { ...column, tasks: updated };
        }
        return column;
      }),
    }));
  },

  deleteTask: (taskId, columnId) => {
    set((state) => ({
      columns: state.columns.map((column) => {
        if (column.id === columnId) {
          const filtered = column.tasks
            .filter((t) => t.id !== taskId)
            .map((t, i) => ({ ...t, order: i }));
          return { ...column, tasks: filtered };
        }
        return column;
      }),
    }));
  },

  updateTask: (taskId, columnId, updates) => {
    set((state) => ({
      columns: state.columns.map((column) => {
        if (column.id === columnId) {
          return {
            ...column,
            tasks: column.tasks.map((task) =>
              task.id === taskId
                ? { ...task, ...updates, updatedAt: new Date().toISOString() }
                : task
            ),
          };
        }
        return column;
      }),
    }));
  },

  reorderTask: (columnId, oldIndex, newIndex) => {
    set((state) => ({
      columns: state.columns.map((column) => {
        if (column.id === columnId) {
          const tasks = [...column.tasks];
          const [movedTask] = tasks.splice(oldIndex, 1);
          tasks.splice(newIndex, 0, movedTask);
          const reordered = tasks.map((t, i) => ({ ...t, order: i }));
          return { ...column, tasks: reordered };
        }
        return column;
      }),
    }));
  },

  getTaskCount: () => {
    return get().columns.reduce((sum, col) => sum + col.tasks.length, 0);
  },

  getColumnTaskCount: (columnId) => {
    const column = get().columns.find((c) => c.id === columnId);
    return column ? column.tasks.length : 0;
  },
}));
