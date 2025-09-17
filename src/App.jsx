import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Header from "./components/Header";
import ShowTask from "./components/ShowTask";
import { v4 as uuidv4 } from "uuid";

function App() {
  // Thème : string simple → pas besoin de JSON.parse
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // TaskList : tableau → JSON.parse nécessaire
  const [taskList, setTaskList] = useState(
    JSON.parse(localStorage.getItem("taskList")) || []
  );

  const [task, setTask] = useState("");
  const [modifyId, setModifyId] = useState(0);

  function sendTask(event) {
    event.preventDefault();
    if (task) {
      if (modifyId) {
        let date = new Date();
        const up = taskList.map((item) => {
          return item.id === modifyId
            ? {
                id: item.id,
                name: task,
                date: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
              }
            : { id: item.id, name: item.name, date: item.date };
        });

        setTaskList(up);
        setModifyId(0);
        setTask("");
      } else {
        let date = new Date();
        setTaskList([
          ...taskList,
          {
            id: uuidv4(),
            name: task,
            date: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
          },
        ]);
        setTask("");
      }
    }
  }

  function deleteTask(id) {
    const up = taskList.filter((item) => item.id !== id);
    setTaskList(up);
  }

  function modifyTask(id) {
    setModifyId(id);
    const selectedTask = taskList.find((item) => item.id === id);
    setTask(selectedTask.name);
  }

  // Sauvegarde du thème (string simple)
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Sauvegarde de la taskList (tableau d’objets)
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
      />
      <ShowTask
        taskList={taskList}
        setTaskList={setTaskList}
        deleteTask={deleteTask}
        modifyTask={modifyTask}
      />
    </div>
  );
}

export default App;
