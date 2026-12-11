package com.example.TaskManager.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.TaskManager.entity.Task;
import com.example.TaskManager.service.TaskService;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

	private final TaskService taskService;

	public TaskController(TaskService taskService) {
		this.taskService = taskService;
	}

	@PostMapping
	public ResponseEntity<Task> createTask(@Valid @RequestBody Task task) {
		return ResponseEntity.status(HttpStatus.CREATED).body(taskService.createTask(task));
	}

	@GetMapping
	public ResponseEntity<List<Task>> getTasks(@RequestParam(required = false) Boolean urgent) {
		return ResponseEntity.ok(taskService.getTasks(urgent));
	}

	@GetMapping("/{id}")
	public ResponseEntity<Task> getTask(@PathVariable Long id) {
		return ResponseEntity.ok(taskService.getTask(id));
	}

	@PutMapping("/{id}")
	public ResponseEntity<Task> updateTask(@PathVariable Long id, @Valid @RequestBody Task task) {
		return ResponseEntity.ok(taskService.updateTask(id, task));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
		taskService.deleteTask(id);
		return ResponseEntity.noContent().build();
	}
}
