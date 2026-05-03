import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, AppRootState } from "@/store";

// Use these everywhere in the app instead of plain useDispatch/useSelector
// They're pre-typed so you get full autocomplete on state and dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: AppRootState) => T): T =>
  useSelector(selector);
