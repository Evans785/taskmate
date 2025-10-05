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
          <span>Todo</span> <span>{taskList.length}</span>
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
                // Tri: Haute > Moyenne > Basse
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
                    marginBottom: "10px",
                    padding: "12px",
                    borderRadius: "8px",
                    background: "#f9f9f9",
                    borderLeft: `6px solid ${priorityColor[item.priority]}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "5px",
                      }}
                    >
                      <span
                        style={{
                          background: `${priorityColor[item.priority]}33`,
                          color: priorityColor[item.priority],
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontWeight: 600,
                          fontSize: "12px",
                        }}
                      >
                        {item.priority}
                      </span>
                      <p
                        onClick={() => toggleComplete(item.id)}
                        style={{
                          textDecoration: item.completed
                            ? "line-through"
                            : "none",
                          cursor: "pointer",
                          fontWeight: 500,
                        }}
                      >
                        {item.name}
                      </p>
                    </div>
                    <small style={{ color: "#888" }}>{item.date}</small>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <i
                      className="bi bi-pencil-square"
                      style={{ cursor: "pointer", color: "#0f6af3" }}
                      onClick={() => modifyTask(item.id)}
                    ></i>
                    <i
                      className="bi bi-trash"
                      style={{ cursor: "pointer", color: "#d82148" }}
                      onClick={() => handleDelete(item)}
                    ></i>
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
