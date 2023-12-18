import { useCallback, useMemo } from "react";
import { useBoardStore } from "@/lib/store";
import type { ColumnId, Priority, Task } from "@/lib/types";

/**
 * Custom hook wrapping the Zustand board store with
 * convenience selectors and memoized computed values.
 */
export function useBoard(filterPriority?: string | null, searchQuery?: string) {
  const columns = useBoardStore((state) => state.columns);
  const projects = useBoardStore((state) => state.projects);
  const activeProjectId = useBoardStore((state) => state.activeProjectId);
  const addTask = useBoardStore((state) => state.addTask);
  const moveTask = useBoardStore((state) => state.moveTask);
  const deleteTask = useBoardStore((state) => state.deleteTask);
  const updateTask = useBoardStore((state) => state.updateTask);
  const reorderTask = useBoardStore((state) => state.reorderTask);

  const filteredColumns = useMemo(() => {
    return columns.map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) => {
        const matchesPriority =
          !filterPriority || task.priority === filterPriority;
        const matchesSearch =
          !searchQuery ||
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          );
        return matchesPriority && matchesSearch;
      }),
    }));
  }, [columns, filterPriority, searchQuery]);

  const totalTasks = useMemo(() => {
    return columns.reduce((sum, col) => sum + col.tasks.length, 0);
  }, [columns]);

  const tasksByPriority = useMemo(() => {
    const allTasks = columns.flatMap((col) => col.tasks);
    return {
      low: allTasks.filter((t) => t.priority === "low").length,
      medium: allTasks.filter((t) => t.priority === "medium").length,
      high: allTasks.filter((t) => t.priority === "high").length,
      critical: allTasks.filter((t) => t.priority === "critical").length,
    };
  }, [columns]);

  const overdueTasks = useMemo(() => {
    const now = new Date();
    return columns
      .flatMap((col) => col.tasks)
      .filter((task) => {
        if (!task.dueDate || task.columnId === "done") return false;
        return new Date(task.dueDate) < now;
      });
  }, [columns]);

  const handleAddTask = useCallback(
    (taskData: Omit<Task, "id" | "createdAt" | "updatedAt" | "order">) => {
      addTask(taskData);
    },
    [addTask]
  );

  const handleMoveTask = useCallback(
    (taskId: string, fromColumn: ColumnId, toColumn: ColumnId) => {
      moveTask(taskId, fromColumn, toColumn);
    },
    [moveTask]
  );

  const handleDeleteTask = useCallback(
    (taskId: string, columnId: ColumnId) => {
      deleteTask(taskId, columnId);
    },
    [deleteTask]
  );

  const handleUpdateTask = useCallback(
    (taskId: string, columnId: ColumnId, updates: Partial<Task>) => {
      updateTask(taskId, columnId, updates);
    },
    [updateTask]
  );

  const handleReorderTask = useCallback(
    (columnId: ColumnId, oldIndex: number, newIndex: number) => {
      reorderTask(columnId, oldIndex, newIndex);
    },
    [reorderTask]
  );

  const findTaskById = useCallback(
    (taskId: string): { task: Task; columnId: ColumnId } | null => {
      for (const column of columns) {
        const task = column.tasks.find((t) => t.id === taskId);
        if (task) return { task, columnId: column.id };
      }
      return null;
    },
    [columns]
  );

  return {
    columns: filteredColumns,
    allColumns: columns,
    projects,
    activeProjectId,
    totalTasks,
    tasksByPriority,
    overdueTasks,
    addTask: handleAddTask,
    moveTask: handleMoveTask,
    deleteTask: handleDeleteTask,
    updateTask: handleUpdateTask,
    reorderTask: handleReorderTask,
    findTaskById,
  };
}
