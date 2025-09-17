import React from "react";

const AddTask = ({ task, setTask, sendTask, modifyId }) => {
  return (
    <section className="addTask">
      <form onSubmit={sendTask}>
        <input
          type="text"
          placeholder="add task"
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />
        <input type="submit" value={modifyId ? "Update" : "Add"} />
      </form>
    </section>
  );
};

export default AddTask;
