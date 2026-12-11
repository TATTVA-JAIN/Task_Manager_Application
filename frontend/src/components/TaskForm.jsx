import { useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "TODO",
  urgent: false,
};

function TaskForm({ onAdd }) {
  const [task, setTask] = useState(emptyTask);
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setTask((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    const added = await onAdd(task);
    if (added) {
      setTask(emptyTask);
    }
    setSubmitting(false);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          name="title"
          value={task.title}
          onChange={updateField}
          maxLength="200"
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={task.description}
          onChange={updateField}
          maxLength="2000"
          rows="3"
        />
      </label>

      <label>
        Status
        <select name="status" value={task.status} onChange={updateField}>
          <option value="TODO">To do</option>
          <option value="IN_PROGRESS">In progress</option>
          <option value="DONE">Done</option>
        </select>
      </label>

      <label className="checkbox-label">
        <input
          name="urgent"
          type="checkbox"
          checked={task.urgent}
          onChange={updateField}
        />
        Urgent
      </label>

      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
