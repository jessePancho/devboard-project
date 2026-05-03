import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TasksState, Task, TaskStatus } from "../../types";

const initialState: TasksState = {
  items: [
    {
      id: "task-1",
      projectId: "project-1",
      title: "Set up Redux store",
      description: "Configure Redux Toolkit with all slices",
      status: "done",
      priority: "high",
      assigneeId: "user-1",
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    },
    {
      id: "task-2",
      projectId: "project-1",
      title: "Build Core UI layout",
      description: "Sidecar, topbar, main content area",
      status: "in-progress",
      priority: "high",
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    },
    {
      id: "task-3",
      projectId: "project-1",
      title: "Build Kanban board view",
      description: "Columns for todo, in-progress, done",
      status: "todo",
      priority: "medium",
      assigneeId: undefined,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    },
  ],
  status: "idle",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.items.push(action.payload);
    },
    removeTask(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    updateTasksStatus(
      state,
      action: PayloadAction<{ id: string; status: TaskStatus }>,
    ) {
      const task = state.items.find((t) => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
        task.updatedAt = new Date().toISOString();
      }
    },
    updateTask(state, action: PayloadAction<Partial<Task> & { id: string }>) {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
      }
    },
  },
});

export const { addTask, removeTask, updateTasksStatus, updateTask } =
  tasksSlice.actions;
export default tasksSlice.reducer;
