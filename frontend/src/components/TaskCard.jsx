import { useState } from "react";

function TaskCard({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
    status: task.status,
    urgent: task.urgent,
  });

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    const saved = await onUpdate(task.id, form);
    setSaving(false);
    if (saved) {
      setEditing(false);
    }
  }

  function handleCancel() {
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
      urgent: task.urgent,
    });
    setEditing(false);
  }

  if (editing) {
    return (
      <form className="task-card task-edit-form" onSubmit={handleSave}>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={updateField}
            maxLength="200"
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={updateField}
            maxLength="2000"
            rows="3"
          />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={updateField}>
            <option value="TODO">To do</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="DONE">Done</option>
          </select>
        </label>
        <label className="checkbox-label">
          <input
            name="urgent"
            type="checkbox"
            checked={form.urgent}
            onChange={updateField}
          />
          Urgent
        </label>
        <div className="button-row">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
          <button type="button" className="secondary-button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    );
  }

  const createdDate = task.createdAt
    ? new Date(task.createdAt).toLocaleString()
    : "Unknown";

  return (
    <article className="task-card">
      <h3>{task.title}</h3>
      <p className="task-description">{task.description || "No description."}</p>
      <p>Status: {task.status.replace("_", " ")}</p>
      <p>{task.urgent ? "Urgent" : "Non-Urgent"}</p>
      <p>Created: {createdDate}</p>
      <div className="button-row">
        <button type="button" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
