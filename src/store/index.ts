import { configureStore } from "@reduxjs/toolkit";
import projectReducer from "./slices/projectsSlice";
import tasksReducer from "./slices/tasksSlice";
import uiReducer from "./slices/uiSlice";
import filtersReducer from "./slices/filtersSlice";
// We'll import slices here as we build them — for now the store is empty
// but wired up correctly so Redux DevTools can already connect to it

export const store = configureStore({
  reducer: {
    projects: projectReducer,
    tasks: tasksReducer,
    ui: uiReducer,
    filters: filtersReducer,
  },
});

// These two types are derived directly from the store itself
// so they always stay in sync — no manual updating needed

export type AppDispatch = typeof store.dispatch;
export type AppRootState = ReturnType<typeof store.getState>;
