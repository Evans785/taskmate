import React from "react";

const AddTask = ({
  task,
  setTask,
  sendTask,
  modifyId,
  priority,
  setPriority,
}) => {
  return (
    <section
      className="addTask"
      style={{
        width: "100%",
        maxWidth: "600px",
        margin: "60px auto 20px",
        background: "#fff",
        border: "1.5px solid #dfdfdf",
        borderRadius: "8px",
        padding: "20px",
        boxSizing: "border-box",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      <form
        onSubmit={sendTask}
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Ajouter une tâche"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />

        {/* Dropdown custom */}
        <div style={{ position: "relative", flexShrink: 0, width: "140px" }}>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              width: "100%",
              appearance: "none",
              WebkitAppearance: "none",
              MozAppearance: "none",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "16px",
              cursor: "pointer",
              backgroundColor: "#fff",
              color: "#333",
            }}
          >
            <option value="Élevée" style={{ color: "red" }}>
              Important
            </option>
            <option value="Moyenne" style={{ color: "orange" }}>
              Normal
            </option>
            <option value="Faible" style={{ color: "green" }}>
              Optionnel
            </option>
          </select>

          {/* Triangle indicateur */}
          <div
            style={{
              pointerEvents: "none",
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: "6px solid #333",
            }}
          ></div>
        </div>

        <input
          type="submit"
          value={modifyId ? "Modifier" : "Ajouter"}
          style={{
            padding: "12px 24px",
            borderRadius: "8px",
            border: "none",
            background: "#0f6af3",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
            fontSize: "16px",
            flexShrink: 0,
          }}
        />
      </form>
    </section>
  );
};

export default AddTask;
