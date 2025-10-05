import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Header from "./components/Header";
import ShowTask from "./components/ShowTask";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [taskList, setTaskList] = useState(
    JSON.parse(localStorage.getItem("taskList")) || []
  );
  const [task, setTask] = useState("");
  const [modifyId, setModifyId] = useState(0);
  const [priority, setPriority] = useState("Medium");

  // Toast
  const [toast, setToast] = useState("");
  const [toastAction, setToastAction] = useState(null);
  const [toastType, setToastType] = useState("info");

  function showToast(message, action = null, type = "info") {
    setToast(message);
    setToastAction(() => action);
    setToastType(type);
    setTimeout(() => {
      setToast("");
      setToastAction(null);
      setToastType("info");
    }, 3000);
  }

  // Ajouter / Modifier
  function sendTask(event) {
    event.preventDefault();
    if (!task) return;

    const date = new Date();
    if (modifyId) {
      const updated = taskList.map((item) =>
        item.id === modifyId
          ? {
              ...item,
              name: task,
              priority,
              date: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
            }
          : item
      );
      setTaskList(updated);
      showToast("Task updated!");
    } else {
      setTaskList([
        ...taskList,
        {
          id: uuidv4(),
          name: task,
          priority,
          completed: false,
          date: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
        },
      ]);
      showToast("Task added!");
    }
    setModifyId(0);
    setTask("");
    setPriority("Medium");
  }

  // Supprimer avec toast “Annuler”
  function deleteTask(id) {
    const taskToDelete = taskList.find((t) => t.id === id);
    setTaskList((prev) => prev.filter((t) => t.id !== id));

    showToast(
      `${taskToDelete.name} deleted`,
      () => setTaskList((prev) => [...prev, taskToDelete]),
      "error"
    );
  }

  // Toggle completion
  function toggleComplete(id) {
    const updated = taskList.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTaskList(updated);
    showToast("Task status updated!");
  }

  // Modifier tâche
  function modifyTask(id) {
    const selected = taskList.find((item) => item.id === id);
    setModifyId(id);
    setTask(selected.name);
    setPriority(selected.priority);
  }

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList));
  }, [taskList]);

  return (
    <div className={theme + " App"}>
      <Header theme={theme} setTheme={setTheme} />
      <AddTask
        task={task}
        setTask={setTask}
        sendTask={sendTask}
        modifyId={modifyId}
        priority={priority}
        setPriority={setPriority}
      />
      <ShowTask
        taskList={taskList}
        setTaskList={setTaskList}
        deleteTask={deleteTask}
        modifyTask={modifyTask}
        toggleComplete={toggleComplete}
        showToast={showToast}
      />

      {/* Toast animé */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "fixed",
              bottom: 30,
              left: "50%",
              transform: "translateX(-50%)",
              background: toastType === "error" ? "#d82148" : "#0f6af3",
              color: "white",
              padding: "12px 20px",
              borderRadius: "8px",
              fontWeight: 500,
              fontSize: "16px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <span>{toast}</span>
            {toastAction && (
              <button
                onClick={() => {
                  toastAction();
                  setToast("");
                  setToastAction(null);
                }}
                style={{
                  background: "white",
                  color: toastType === "error" ? "#d82148" : "#0f6af3",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Annuler
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
