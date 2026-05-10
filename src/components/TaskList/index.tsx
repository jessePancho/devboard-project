"use client";

import { useAppSelector } from "@/store/hooks";

const TaskList = () => {
  const activeProjectId = useAppSelector(
    (state) => state.projects.activeProjectId,
  );
  const tasks = useAppSelector((state) => state.tasks.items);
  const filteredTasks = tasks.filter(
    (task) => task.projectId === activeProjectId,
  );

  return (
    <div>
      <h2 style={{ fontSize: "1rem", fontWeight: 500, marginBottom: "1rem" }}>
        Tasks
      </h2>

      {filteredTasks.length === 0 ? (
        <p style={{ color: "#888", fontSize: "0.9rem" }}>
          No tasks for this project yet.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                marginBottom: "0.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                  {task.title}
                </span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "2px 8px",
                      borderRadius: "4px",
                      background:
                        task.status === "done"
                          ? "#e8f5e9"
                          : task.status === "in-progress"
                            ? "#fff3e0"
                            : "#f3f4f6",
                      color:
                        task.status === "done"
                          ? "#2e7d32"
                          : task.status === "in-progress"
                            ? "#e65100"
                            : "#6b7280",
                    }}
                  >
                    {task.status}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "2px 8px",
                      borderRadius: "4px",
                      background:
                        task.priority === "high"
                          ? "#fce4ec"
                          : task.priority === "medium"
                            ? "#fff8e1"
                            : "#f3f4f6",
                      color:
                        task.priority === "high"
                          ? "#c62828"
                          : task.priority === "medium"
                            ? "#f57f17"
                            : "#6b7280",
                    }}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>

              {task.description && (
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#888",
                    margin: "0.25rem 0 0",
                  }}
                >
                  {task.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
