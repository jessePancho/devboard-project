import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { UiState } from "@/types";

const initialState: UiState = {
  sidebarOpen: true,
  activeModal: null,
  selectedTaskId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    openTaskDetail(state, action: PayloadAction<string>) {
      state.activeModal = "task-detail";
      state.selectedTaskId = action.payload;
    },
    openNewTaskModal(state) {
      state.activeModal = "new-task";
    },
    openNewProjectModal(state) {
      state.activeModal = "new-project";
      state.selectedTaskId = null;
    },
    closeModal(state) {
      state.activeModal = null;
      state.selectedTaskId = null;
    },
  },
});

export const {
  toggleSidebar,
  openTaskDetail,
  openNewTaskModal,
  openNewProjectModal,
  closeModal,
} = uiSlice.actions;
export default uiSlice.reducer;
