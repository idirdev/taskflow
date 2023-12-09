"use client";

import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useBoard } from "@/hooks/useBoard";
import { useDragDrop } from "@/hooks/useDragDrop";
import Column from "./Column";
import TaskCard from "./TaskCard";

interface BoardProps {
  filterPriority: string | null;
  searchQuery: string;
}

export default function Board({ filterPriority, searchQuery }: BoardProps) {
  const { columns } = useBoard(filterPriority, searchQuery);
  const {
    activeTask,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useDragDrop();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <div className="flex gap-6 p-6 h-[calc(100vh-4rem)] overflow-x-auto">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        {columns.map((column) => (
          <Column key={column.id} column={column} />
        ))}

        <DragOverlay dropAnimation={null}>
          {activeTask ? (
            <div className="drag-overlay">
              <TaskCard
                task={activeTask}
                isDragging
                onDelete={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
