import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    FormsModule,
    NgFor,
    NgClass,
    RouterLink
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  title = '';

  constructor(
    public taskService: TaskService
  ) {}

  addTask() {

    if (this.title.trim()) {

      this.taskService.addTask(
        this.title
      );

      this.title = '';
    }
  }
}
