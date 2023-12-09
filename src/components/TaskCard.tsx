"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "@/lib/types";
import {
  getPriorityColor,
  getInitials,
  getAvatarColor,
  formatDate,
  truncateText,
} from "@/utils/helpers";

interface TaskCardProps {
  task: Task;
  isDragging?: boolean;
  onDelete: () => void;
}

export default function TaskCard({
  task,
  isDragging = false,
  onDelete,
}: TaskCardProps) {
  const [showActions, setShowActions] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.3 : 1,
  };

  const priorityClasses = getPriorityColor(task.priority);
  const avatarColor = getAvatarColor(task.assignee);
  const initials = getInitials(task.assignee);
  const dueDateLabel = formatDate(task.dueDate);
  const isOverdue =
    task.dueDate &&
    task.columnId !== "done" &&
    new Date(task.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`task-card group relative rounded-xl border border-board-border bg-board-card p-4 cursor-grab active:cursor-grabbing ${
        isDragging ? "shadow-2xl ring-2 ring-blue-500/40" : ""
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Actions menu */}
      {showActions && (
        <div className="absolute top-3 right-3 flex items-center gap-1 animate-fade-in">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 rounded-md hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors"
            aria-label="Delete task"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Priority badge */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${priorityClasses} ${
            task.priority === "critical" ? "priority-critical" : ""
          }`}
        >
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>
        {isOverdue && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
            Overdue
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium text-slate-200 mb-1.5 leading-snug">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-slate-500 mb-3 leading-relaxed">
          {truncateText(task.description, 100)}
        </p>
      )}

      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-xs bg-slate-700/50 text-slate-400 border border-slate-600/30"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer: assignee + due date */}
      <div className="flex items-center justify-between pt-2 border-t border-board-border/50">
        {/* Assignee avatar */}
        <div className="flex items-center gap-2">
          <div
            className={`w-6 h-6 rounded-full ${avatarColor} flex items-center justify-center`}
          >
            <span className="text-[10px] font-bold text-white">{initials}</span>
          </div>
          <span className="text-xs text-slate-500">{task.assignee}</span>
        </div>

        {/* Due date */}
        {task.dueDate && (
          <span
            className={`text-xs flex items-center gap-1 ${
              isOverdue ? "text-red-400" : "text-slate-500"
            }`}
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {dueDateLabel}
          </span>
        )}
      </div>
    </div>
  );
}
