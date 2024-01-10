# 📋 TaskFlow

A beautiful, modern Kanban-style project management app with drag-and-drop support — built with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwind-css) ![License](https://img.shields.io/badge/License-MIT-green)

![TaskFlow Screenshot](screenshot.png)

## Features

- **Drag & Drop** — Seamlessly move tasks between columns using @dnd-kit
- **Three Default Columns** — To Do, In Progress, and Done
- **Priority System** — Low, Medium, High, and Critical priority levels with color-coded badges
- **Task Management** — Create, update, and delete tasks with a clean modal interface
- **Search & Filter** — Real-time search across task titles, descriptions, assignees, and tags
- **Priority Filtering** — Filter the board by priority level from the sidebar
- **Assignee Avatars** — Auto-generated initials with consistent color mapping
- **Due Date Tracking** — Relative date display with overdue warnings
- **Tag System** — Organize tasks with comma-separated tags
- **Dark Theme** — Polished dark UI designed for long working sessions
- **Responsive Sidebar** — Collapsible sidebar with project list and quick stats
- **Keyboard Accessible** — Full keyboard support for drag-and-drop operations
- **Client-Side State** — Fast, persistent state management with Zustand

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript 5](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [@dnd-kit](https://dndkit.com/) | Drag-and-drop toolkit |
| [Zustand](https://zustand-demo.pmnd.rs/) | Lightweight state management |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/taskflow.git

# Navigate to the project directory
cd taskflow

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
taskflow/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and dark theme
│   │   ├── layout.tsx           # Root layout with Inter font
│   │   └── page.tsx             # Main page (Header + Sidebar + Board)
│   ├── components/
│   │   ├── AddTaskModal.tsx     # Modal form for creating tasks
│   │   ├── Board.tsx            # DndContext wrapper with columns
│   │   ├── Column.tsx           # Droppable column with sortable tasks
│   │   ├── Header.tsx           # App header with search and add button
│   │   ├── Sidebar.tsx          # Project list, filters, and stats
│   │   └── TaskCard.tsx         # Draggable task card component
│   ├── hooks/
│   │   ├── useBoard.ts          # Board state hook with filtering
│   │   └── useDragDrop.ts       # Drag-and-drop event handlers
│   ├── lib/
│   │   ├── store.ts             # Zustand store with default data
│   │   └── types.ts             # TypeScript type definitions
│   └── utils/
│       └── helpers.ts           # ID generation, formatting, colors
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies and scripts
```

## Usage

1. **Add a task** — Click the "Add Task" button in the header to open the creation modal
2. **Drag tasks** — Click and drag any task card to reorder within a column or move between columns
3. **Delete tasks** — Hover over a task card and click the trash icon
4. **Search** — Use the search bar in the header to filter tasks by title, description, assignee, or tags
5. **Filter by priority** — Click a priority level in the sidebar to filter the board
6. **Toggle sidebar** — Click the hamburger menu to show/hide the sidebar

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 🇫🇷 Français

Application de gestion de projet style Kanban avec support glisser-déposer — construite avec Next.js, TypeScript et Tailwind CSS.

### Fonctionnalités

- **Glisser-Déposer** — Déplacez les tâches entre les colonnes avec @dnd-kit
- **Trois colonnes par défaut** — À faire, En cours et Terminé
- **Système de priorités** — Niveaux Faible, Moyen, Élevé et Critique avec badges colorés
- **Gestion des tâches** — Créez, modifiez et supprimez des tâches via une interface modale
- **Recherche et filtrage** — Recherche en temps réel sur les titres, descriptions, assignés et tags
- **Avatars des assignés** — Initiales auto-générées avec mappage de couleurs cohérent
- **Suivi des dates d'échéance** — Affichage de dates relatives avec avertissements de retard
- **Thème sombre** — Interface sombre soignée conçue pour les longues sessions de travail

### Démarrage rapide

```bash
npm install
npm run dev
```
