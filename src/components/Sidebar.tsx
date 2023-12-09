"use client";

import { useBoard } from "@/hooks/useBoard";
import type { Priority } from "@/lib/types";

interface SidebarProps {
  filterPriority: string | null;
  onFilterChange: (priority: string | null) => void;
}

const priorities: { value: Priority | null; label: string; color: string; dot: string }[] = [
  { value: null, label: "All Tasks", color: "text-slate-300", dot: "bg-slate-400" },
  { value: "critical", label: "Critical", color: "text-red-400", dot: "bg-red-500" },
  { value: "high", label: "High", color: "text-red-400", dot: "bg-red-400" },
  { value: "medium", label: "Medium", color: "text-amber-400", dot: "bg-amber-500" },
  { value: "low", label: "Low", color: "text-green-400", dot: "bg-green-500" },
];

export default function Sidebar({ filterPriority, onFilterChange }: SidebarProps) {
  const { projects, tasksByPriority, overdueTasks, totalTasks } = useBoard();

  return (
    <aside className="w-64 shrink-0 border-r border-board-border bg-board-bg overflow-y-auto">
      <div className="p-4 space-y-6">
        {/* Projects section */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Projects
          </h3>
          <ul className="space-y-1">
            {projects.map((project) => (
              <li key={project.id}>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    project.isActive
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-slate-400 hover:bg-board-hover hover:text-slate-300"
                  }`}
                >
                  <span className="text-base">{project.icon}</span>
                  <span className="flex-1 text-left truncate">{project.name}</span>
                  <span className="text-xs text-slate-600 bg-board-card px-1.5 py-0.5 rounded">
                    {project.taskCount}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-board-border" />

        {/* Filter by priority */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Filter by Priority
          </h3>
          <ul className="space-y-1">
            {priorities.map((p) => {
              const isActive = filterPriority === p.value;
              const count =
                p.value === null
                  ? totalTasks
                  : tasksByPriority[p.value as Priority] ?? 0;

              return (
                <li key={p.label}>
                  <button
                    onClick={() => onFilterChange(isActive && p.value !== null ? null : p.value)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-board-hover text-white"
                        : "text-slate-400 hover:bg-board-hover hover:text-slate-300"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                    <span className="flex-1 text-left">{p.label}</span>
                    <span className="text-xs text-slate-600">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Divider */}
        <div className="border-t border-board-border" />

        {/* Overdue tasks */}
        {overdueTasks.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3">
              Overdue ({overdueTasks.length})
            </h3>
            <ul className="space-y-2">
              {overdueTasks.map((task) => (
                <li
                  key={task.id}
                  className="px-3 py-2 rounded-lg bg-red-500/5 border border-red-500/10"
                >
                  <p className="text-sm text-slate-300 truncate">{task.title}</p>
                  <p className="text-xs text-red-400/70 mt-0.5">
                    Due {new Date(task.dueDate!).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Stats */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Quick Stats
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="px-3 py-2 rounded-lg bg-board-card border border-board-border">
              <p className="text-lg font-bold text-slate-200">{totalTasks}</p>
              <p className="text-xs text-slate-500">Total</p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-board-card border border-board-border">
              <p className="text-lg font-bold text-green-400">
                {tasksByPriority.low + tasksByPriority.medium}
              </p>
              <p className="text-xs text-slate-500">On Track</p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-board-card border border-board-border">
              <p className="text-lg font-bold text-amber-400">
                {tasksByPriority.high}
              </p>
              <p className="text-xs text-slate-500">High</p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-board-card border border-board-border">
              <p className="text-lg font-bold text-red-400">
                {tasksByPriority.critical}
              </p>
              <p className="text-xs text-slate-500">Critical</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
