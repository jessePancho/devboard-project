import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProjectsState, Project } from "../../types";

const initialState: ProjectsState = {
  items: [
    {
      id: "project-1",
      name: "DevBoard",
      description: "The app we are",
      memberIds: ["user-1"],
      createdAt: "2024-01-01T00:00:00Z",
    },
  ],
  activeProjectId: "project-1",
  status: "idle",
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setActiveProject(state, action: PayloadAction<string>) {
      state.activeProjectId = action.payload;
    },
    addProject(state, action: PayloadAction<Project>) {
      state.items.push(action.payload);
    },
    removeProject(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { setActiveProject, addProject, removeProject } =
  projectsSlice.actions;
export default projectsSlice.reducer;
