import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// Couleurs selon priorité
const priorityColor = {
  Important: "#d82148",
  Normal: "#f39c12",
  Optionnel: "#27ae60",
};

const ShowTask = ({
  taskList,
  setTaskList,
  deleteTask,
  modifyTask,
  toggleComplete,
  showToast,
}) => {
  const handleDelete = (item) => {
    deleteTask(item.id);
  };

  const handleClearAll = () => {
    if (!taskList.length) return;
    const allTasks = [...taskList];
    setTaskList([]);
    showToast(
      "Toutes les tâches ont été supprimées",
      () => {
        setTaskList(allTasks);
      },
      "error"
    );
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "Élevée":
        return { color: "#ff4d4d", label: "Important" };
      case "Moyenne":
        return { color: "#ffa500", label: "Normal" };
      case "Faible":
        return { color: "#2ecc71", label: "Optionnel" };
      default:
        return { color: "#ccc", label: "Aucune" };
    }
  };

  return (
    <section className="showTask">
      <div
        className="header-tasks"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <p>
          <span>Tâches</span> <span>{taskList.length}</span>
        </p>
        <button
          onClick={handleClearAll}
          style={{
            background: "#d82148",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Supprimer tout
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <AnimatePresence>
          {taskList.length > 0 ? (
            taskList
              .sort((a, b) => {
                const order = { Important: 1, Normal: 2, Optionnel: 3 };
                return order[a.priority] - order[b.priority];
              })
              .map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                  }}
                  style={{
                    marginBottom: "12px",
                    borderRadius: "10px",
                    background: "#fff",
                    display: "flex",
                    overflow: "hidden",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                >
                  {/* Bande verticale de priorité */}
                  <div
                    style={{
                      background: priorityColor[item.priority],
                      color: "white",
                      writingMode: "vertical-rl",
                      textOrientation: "mixed",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      fontSize: "12px",
                      padding: "10px 5px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      letterSpacing: "1px",
                    }}
                  >
                    {item.priority}
                  </div>

                  {/* Contenu principal */}
                  <div
                    style={{
                      flex: 1,
                      padding: "12px 15px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <p
                        onClick={() => toggleComplete(item.id)}
                        style={{
                          textDecoration: item.completed
                            ? "line-through"
                            : "none",
                          cursor: "pointer",
                          fontWeight: 500,
                          fontSize: "15px",
                          marginBottom: "4px",
                        }}
                      >
                        {item.name}
                      </p>
                      <small style={{ color: "#888", fontSize: "12px" }}>
                        {item.date}
                      </small>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <i
                        className="bi bi-pencil-square"
                        style={{
                          cursor: "pointer",
                          color: "#0f6af3",
                          fontSize: "18px",
                        }}
                        onClick={() => modifyTask(item.id)}
                      ></i>
                      <i
                        className="bi bi-trash"
                        style={{
                          cursor: "pointer",
                          color: "#d82148",
                          fontSize: "18px",
                        }}
                        onClick={() => handleDelete(item)}
                      ></i>
                    </div>
                  </div>
                </motion.li>
              ))
          ) : (
            <p
              style={{ textAlign: "center", color: "#888", marginTop: "20px" }}
            >
              Aucune tâche
            </p>
          )}
        </AnimatePresence>
      </ul>
    </section>
  );
};

export default ShowTask;
