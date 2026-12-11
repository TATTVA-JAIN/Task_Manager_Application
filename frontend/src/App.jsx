import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import taskService from "./services/taskService.js";

const filters = [
  { label: "All Tasks", value: null },
  { label: "Urgent Tasks", value: true },
  { label: "Non-Urgent Tasks", value: false },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks(currentFilter = filter) {
    setLoading(true);
    setError("");
    try {
      const response = await taskService.getTasks(currentFilter);
      setTasks(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          "Could not load tasks. Check that the backend and database are running.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks(filter);
  }, [filter]);

  async function addTask(task) {
    setError("");
    try {
      await taskService.createTask(task);
      await loadTasks();
      return true;
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not create the task.");
      return false;
    }
  }

  async function updateTask(id, task) {
    setError("");
    try {
      await taskService.updateTask(id, task);
      await loadTasks();
      return true;
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not update the task.");
      return false;
    }
  }

  async function deleteTask(id) {
    setError("");
    try {
      await taskService.deleteTask(id);
      await loadTasks();
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not delete the task.");
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Task Manager</h1>
      </header>

      <section>
        <h2>Add Task</h2>
        <TaskForm onAdd={addTask} />
      </section>

      <section>
        <h2>Tasks</h2>
        <nav className="filters" aria-label="Task filters">
          {filters.map((item) => (
            <button
              key={item.label}
              type="button"
              className={filter === item.value ? "filter-active" : "secondary-button"}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {error && <p className="error-message" role="alert">{error}</p>}
        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
        )}
      </section>
    </main>
  );
}

export default App;
