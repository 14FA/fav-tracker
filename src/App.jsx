import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Completed from "./pages/Completed.jsx";
import ActiveTasks from "./pages/ActiveTasks.jsx";
import About from "./pages/About.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    document.title = `Tasks: ${tasks.length}`;
  }, [tasks]);

  function addTask() {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      priority: priority,
    };

    setTasks([...tasks, task]);
    setNewTask("");
    setPriority("Low");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleComplete(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Dashboard (Home page) */}
        <Route
          path="/"
          element={
            <Dashboard
              tasks={tasks}
              newTask={newTask}
              setNewTask={setNewTask}
              priority={priority}
              setPriority={setPriority}
              addTask={addTask}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
            />
          }
        />

        {/* Active Tasks page */}
        <Route
          path="/active"
          element={<ActiveTasks tasks={tasks} />}
        />

        {/* Completed Tasks page */}
        <Route
          path="/completed"
          element={
            <Completed
              tasks={tasks}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
            />
          }
        />

        {/* About page */}
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;