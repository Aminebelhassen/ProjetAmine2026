package com.projetamine.app.service;

import com.projetamine.app.model.Task;
import com.projetamine.app.model.TaskStatus;

import java.util.List;

public interface TaskService {
    List<Task> getAllTasks();
    Task getTaskById(Long id);
    Task createTask(Task task);
    Task updateTask(Long id, Task task);
    void deleteTask(Long id);
    List<Task> getTasksByStatus(TaskStatus status);
}