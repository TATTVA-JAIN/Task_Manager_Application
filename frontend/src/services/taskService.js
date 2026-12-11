import axios from "axios";

const taskApi = axios.create({
  baseURL: "http://localhost:8080/api/tasks",
});

const getTasks = (urgent) => {
  const params = urgent === null ? {} : { urgent };
  return taskApi.get("", { params });
};

const createTask = (task) => taskApi.post("", task);
const updateTask = (id, task) => taskApi.put(`/${id}`, task);
const deleteTask = (id) => taskApi.delete(`/${id}`);

export default {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
