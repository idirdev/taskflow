"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Board from "@/components/Board";
import AddTaskModal from "@/components/AddTaskModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [filterPriority, setFilterPriority] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleToggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <>
      <Header
        onAddTask={handleOpenModal}
        onToggleSidebar={handleToggleSidebar}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="flex flex-1 overflow-hidden">
        {isSidebarOpen && (
          <Sidebar
            filterPriority={filterPriority}
            onFilterChange={setFilterPriority}
          />
        )}
        <main className="flex-1 overflow-x-auto">
          <Board filterPriority={filterPriority} searchQuery={searchQuery} />
        </main>
      </div>
      {isModalOpen && <AddTaskModal onClose={handleCloseModal} />}
    </>
  );
}
