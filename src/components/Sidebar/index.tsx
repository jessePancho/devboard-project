"use client";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveProject } from "@/store/slices/projectsSlice";

const Sidebar = () => {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((state) => state.projects.items);
  const activeProjectId = useAppSelector(
    (state) => state.projects.activeProjectId,
  );
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  if (!sidebarOpen) return null;

  return (
    <aside className="sidebar">
      <h2
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "#888",
          textTransform: "uppercase",
        }}
      >
        Projects
      </h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {projects.map((project) => (
          <li key={project.id}>
            <button
              onClick={() => dispatch(setActiveProject(project.id))}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "0.5rem 0.75rem",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "0.9rem",
                background: project.id === activeProjectId ? "#f0f0ff" : "none",
                color: project.id === activeProjectId ? "#4f46e5" : "#1a1a1a",
                fontWeight: project.id === activeProjectId ? 500 : 400,
              }}
            >
              {project.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
