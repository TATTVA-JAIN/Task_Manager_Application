package com.example.TaskManager.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.TaskManager.entity.Task;
import com.example.TaskManager.exception.ResourceNotFoundException;
import com.example.TaskManager.repository.TaskRepository;

@Service
public class TaskService {

	private final TaskRepository taskRepository;

	public TaskService(TaskRepository taskRepository) {
		this.taskRepository = taskRepository;
	}

	public Task createTask(Task task) {
		task.setId(null);
		task.setCreatedAt(null);
		return taskRepository.save(task);
	}

	public List<Task> getTasks(Boolean urgent) {
		if (urgent == null) {
			return taskRepository.findAll();
		}
		return taskRepository.findByUrgent(urgent);
	}

	public Task getTask(Long id) {
		return taskRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Task not found with id " + id));
	}

	@Transactional
	public Task updateTask(Long id, Task updatedTask) {
		Task task = getTask(id);
		task.setTitle(updatedTask.getTitle());
		task.setDescription(updatedTask.getDescription());
		task.setStatus(updatedTask.getStatus());
		task.setUrgent(updatedTask.getUrgent());
		return taskRepository.save(task);
	}

	public void deleteTask(Long id) {
		Task task = getTask(id);
		taskRepository.delete(task);
	}
}
