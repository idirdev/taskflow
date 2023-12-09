"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Column as ColumnType } from "@/lib/types";
import { useBoard } from "@/hooks/useBoard";
import TaskCard from "./TaskCard";

interface ColumnProps {
  column: ColumnType;
}

export default function Column({ column }: ColumnProps) {
  const { deleteTask } = useBoard();

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const taskIds = column.tasks.map((task) => task.id);

  return (
    <div className="flex flex-col w-80 shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2.5">
          <span className="text-base">{column.icon}</span>
          <h2 className="text-sm font-semibold text-slate-200">
            {column.title}
          </h2>
          <span
            className="flex items-center justify-center w-5 h-5 text-xs font-medium rounded-full"
            style={{
              backgroundColor: column.color + "20",
              color: column.color,
            }}
          >
            {column.tasks.length}
          </span>
        </div>
        <button className="p-1 rounded hover:bg-board-hover transition-colors">
          <svg
            className="w-4 h-4 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
            />
          </svg>
        </button>
      </div>

      {/* Top accent bar */}
      <div
        className="h-0.5 rounded-full mb-3"
        style={{ backgroundColor: column.color }}
      />

      {/* Droppable task list */}
      <div
        ref={setNodeRef}
        className={`flex-1 flex flex-col gap-3 p-2 rounded-xl transition-colors min-h-[200px] ${
          isOver
            ? "bg-blue-500/5 border-2 border-dashed border-blue-500/30"
            : "bg-transparent border-2 border-transparent"
        }`}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {column.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => deleteTask(task.id, column.id)}
            />
          ))}
        </SortableContext>

        {column.tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-slate-600">
            <svg
              className="w-10 h-10 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <p className="text-sm">No tasks yet</p>
            <p className="text-xs mt-1">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}
