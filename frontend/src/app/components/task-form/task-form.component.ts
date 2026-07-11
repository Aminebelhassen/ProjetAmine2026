import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<void>();

  taskStatuses = Object.values(TaskStatus);

  newTask: Task = {
    title: '',
    description: '',
    status: TaskStatus.TODO,
    dueDate: ''
  };

  constructor(private taskService: TaskService) {}

  onSubmit(): void {
    if (!this.newTask.title) {
      return;
    }

    this.taskService.createTask(this.newTask).subscribe({
      next: () => {
        this.resetForm();
        this.taskCreated.emit();
      },
      error: (err) => console.error('Erreur lors de la création:', err)
    });
  }

  resetForm(): void {
    this.newTask = {
      title: '',
      description: '',
      status: TaskStatus.TODO,
      dueDate: ''
    };
  }
}
