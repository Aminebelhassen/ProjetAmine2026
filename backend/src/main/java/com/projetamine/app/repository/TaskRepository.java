package com.projetamine.app.repository;

import com.projetamine.app.model.Task;
import com.projetamine.app.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatus(TaskStatus status);
}