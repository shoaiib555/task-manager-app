import { useState } from "react";
import "./App.css";
import iconImg from "./assets/task-icon.png";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("userTodo")) || [];
    } catch {
      return [];
    }
  });
  const [error, setError] = useState("");

  const addTodo = () => {
    if (!task.trim()) {
      setError("Please enter a Task");
      return;
    }
    const savedTodo = [...todos, task];
    try {
      localStorage.setItem("userTodo", JSON.stringify(savedTodo));
    } catch (error) {
      console.error("Failed to save tasks:", error);
    }

    setTodos(savedTodo);
    setTask("");
    setError("");
  };

  const delTodo = (index) => {
    const updateTodo = todos.filter((item, i) => {
      return i !== index;
    });
    try {
      localStorage.setItem("userTodo", JSON.stringify(updateTodo));
    } catch (error) {
      console.error("Failed to delete tasks:", error);
    }
    setTodos(updateTodo);
  };

  const handleClearAll = () => {
    try {
      localStorage.removeItem("userTodo");
    } catch (error) {
      console.error("Failed to clear tasks:", error);
    }

    setTodos([]);
  };

  return (
    <>
      <div className="main-sec">
        <div className="d-flex align-items-center gap-2 gap-sm-3 justify-content-center">
          <img src={iconImg} alt="icon" className="icon-img mt-1" />
          <h2 className="text-center fs-2 fw-bold mt-2 customColor1">
            Task Manager
          </h2>
        </div>
        <p className=" text-center customColor2">
          Organize and manage your daily tasks.
        </p>
        <div className="d-flex gap-2 gap-sm-3 mt-4 mb-5 px-2 px-sm-3">
          <div className="d-flex flex-column flex-grow-1">
            <input
              className="form-control"
              type="text"
              value={task}
              placeholder="Add a new task..."
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
            />
            {error && <p className="todo-error">{error}</p>}
          </div>
          <button
            className="btn btn-success text-nowrap align-self-start"
            onClick={addTodo}
          >
            Add Task
          </button>
        </div>

        {todos.length === 0 ? (
          <p className="text-center fs-5 customColor2">
            No tasks available yet
          </p>
        ) : (
          <div className="overflow-y-auto custom-scroll pe-2">
            {todos.map((todo, index) => (
              <div
                key={index}
                className="d-flex justify-content-between align-items-start gap-2 gap-sm-4"
              >
                <ul className="ps-3">
                  <li className="fs-6 text-break customColor2 mb-1">{todo}</li>
                </ul>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => delTodo(index)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="d-flex justify-content-center mt-3 mb-0">
          {todos.length > 0 && (
            <button className="btn btn-warning btn-sm" onClick={handleClearAll}>
              Clear All
            </button>
          )}
        </div>
      </div>
    </>
  );
}
export default App;
