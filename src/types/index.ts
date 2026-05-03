// --- User ---
export interface User {
  id: string;
  name: string;
  email: string;
}

// --- Task ---
// there are union types instead of enums
export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  projectId: string; // which board this task belongs to
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string; // references User.id — optional, tasks can be unassigned
  createdAt: string; // ISO date string e.g. "2024-01-15T10:30:00Z"
  updatedAt: string;
}

//--- Project

export interface Project {
  id: string;
  name: string;
  description?: string;
  memberIds: string[]; // array of User.ids on this project
  createdAt: string;
}

// ─── Redux state slices ──────────────────────────────────────────────────────

export interface ProjectsState {
  items: Project[];
  activeProjectId: string | null; // which project the user currently has open
  status: "idle" | "loading" | "error";
}

export interface TasksState {
  items: Task[];
  status: "idle" | "loading" | "error";
}

// Shape of the ui slice — controls modals and sidebar

export interface UiState {
  sidebarOpen: boolean;
  activeModal: "task-detail" | "new-task" | "new-project" | null;
  selectedTaskId: string | null; // which task is open in the modal
}

// Shape of the filters slice
export interface FilterState {
  assigneeId: string | null;
  priority: TaskPriority | null;
  searchQuery: string;
}

// ─── Root state ─────────

// The full Redux store shape — used by typed hooks later

export interface RootState {
  projects: ProjectsState;
  tasks: TasksState;
  ui: UiState;
  filters: FilterState;
}
