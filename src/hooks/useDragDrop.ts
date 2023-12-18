import { useState, useCallback } from "react";
import type {
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import type { ColumnId } from "@/lib/types";
import { useBoard } from "./useBoard";

interface DragState {
  activeId: string | null;
  activeColumnId: ColumnId | null;
  overColumnId: ColumnId | null;
}

/**
 * Custom hook encapsulating all drag-and-drop logic
 * for the Kanban board using @dnd-kit.
 */
export function useDragDrop() {
  const { moveTask, reorderTask, findTaskById, allColumns } = useBoard();

  const [dragState, setDragState] = useState<DragState>({
    activeId: null,
    activeColumnId: null,
    overColumnId: null,
  });

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const { active } = event;
      const taskId = active.id as string;
      const result = findTaskById(taskId);

      if (result) {
        setDragState({
          activeId: taskId,
          activeColumnId: result.columnId,
          overColumnId: result.columnId,
        });
      }
    },
    [findTaskById]
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { over } = event;

      if (!over || !dragState.activeId) return;

      const overId = over.id as string;

      // Check if we are over a column directly
      const isOverColumn = allColumns.some((col) => col.id === overId);
      if (isOverColumn) {
        setDragState((prev) => ({
          ...prev,
          overColumnId: overId as ColumnId,
        }));
        return;
      }

      // Otherwise we are over a task — find which column it belongs to
      const overTask = findTaskById(overId);
      if (overTask) {
        setDragState((prev) => ({
          ...prev,
          overColumnId: overTask.columnId,
        }));
      }
    },
    [dragState.activeId, allColumns, findTaskById]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over || !dragState.activeColumnId) {
        setDragState({ activeId: null, activeColumnId: null, overColumnId: null });
        return;
      }

      const activeId = active.id as string;
      const overId = over.id as string;
      const fromColumn = dragState.activeColumnId;

      // Determine the target column
      const isOverColumn = allColumns.some((col) => col.id === overId);
      let toColumn: ColumnId;

      if (isOverColumn) {
        toColumn = overId as ColumnId;
      } else {
        const overTask = findTaskById(overId);
        toColumn = overTask ? overTask.columnId : fromColumn;
      }

      // If dropping in the same column, reorder
      if (fromColumn === toColumn) {
        const column = allColumns.find((c) => c.id === fromColumn);
        if (column) {
          const oldIndex = column.tasks.findIndex((t) => t.id === activeId);
          const newIndex = column.tasks.findIndex((t) => t.id === overId);
          if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
            reorderTask(fromColumn, oldIndex, newIndex);
          }
        }
      } else {
        // Move task to a different column
        moveTask(activeId, fromColumn, toColumn);
      }

      setDragState({ activeId: null, activeColumnId: null, overColumnId: null });
    },
    [dragState.activeColumnId, allColumns, findTaskById, moveTask, reorderTask]
  );

  const handleDragCancel = useCallback(() => {
    setDragState({ activeId: null, activeColumnId: null, overColumnId: null });
  }, []);

  const activeTask = dragState.activeId
    ? findTaskById(dragState.activeId)
    : null;

  return {
    activeId: dragState.activeId,
    activeColumnId: dragState.activeColumnId,
    overColumnId: dragState.overColumnId,
    activeTask: activeTask?.task ?? null,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  };
}
