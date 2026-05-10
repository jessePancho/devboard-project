import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { FilterState, TaskPriority } from "@/types";

const initialState: FilterState = {
  assigneeId: null,
  priority: null,
  searchQuery: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setAssigneeFilter(state, action: PayloadAction<string | null>) {
      state.assigneeId = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<TaskPriority | null>) {
      state.priority = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    clearFilters(state) {
      state.assigneeId = null;
      state.priority = null;
      state.searchQuery = "";
    },
  },
});

export const {
  setAssigneeFilter,
  setPriorityFilter,
  setSearchQuery,
  clearFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
{
  /* this is imported to store */
}
