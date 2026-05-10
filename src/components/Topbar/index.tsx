"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar } from "@/store/slices/uiSlice";

const Topbar = () => {
  const dispatch = useAppDispatch();
  const activeProjectId = useAppSelector(
    (state) => state.projects.activeProjectId,
  );
  const projects = useAppSelector((state) => state.projects.items);
  const activeProject = projects.find((p) => p.id === activeProjectId);
  return (
    <header className="topbar">
      <button
        onClick={() => dispatch(toggleSidebar())}
        style={{
          background: "none",
          border: "none",
          fontSize: "1.2rem",
          cursor: "pointer",
          marginRight: "1rem",
        }}
      >
        ☰
      </button>
      <h1 style={{ fontSize: "1rem", fontWeight: 500, margin: 0 }}>
        {activeProject ? activeProject.name : "DevBoard"}
      </h1>
    </header>
  );
};

export default Topbar;
