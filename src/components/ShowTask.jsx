import React from "react";

const ShowTask = ({ taskList, setTaskList, deleteTask, modifyTask }) => {
  return (
    <section className="showTask">
      <div>
        <p>
          <span>Todo</span>
          <span>{taskList.length}</span>
        </p>
        <button onClick={() => setTaskList([])}> Clear All</button>
      </div>
      <ul>
        {taskList.length > 0
          ? taskList.map((item) => (
              <li key={item.id}>
                <div>
                  <p>{item.name}</p>
                  <div>
                    <i
                      className="bi bi-pencil-square"
                      onClick={() => modifyTask(item.id)}
                    ></i>
                    <i
                      className="bi bi-trash"
                      onClick={() => deleteTask(item.id)}
                    ></i>
                  </div>
                </div>
                <p>{item.date}</p>
              </li>
            ))
          : "No Tasks"}
      </ul>
    </section>
  );
};

export default ShowTask;
