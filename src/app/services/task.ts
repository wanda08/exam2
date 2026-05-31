import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  tasks: any[] = [];

  addTask(title: string) {

    this.tasks.push({
      id: Date.now(),
      title: title,
      completed: false
    });

  }

  getTasks() {
    return this.tasks;
  }

  completeTask(id: number) {

    const task =
      this.tasks.find(
        t => t.id === id
      );

    if (task) {
      task.completed = true;
    }
  }

  deleteTask(id: number) {

    this.tasks =
      this.tasks.filter(
        t => t.id !== id
      );

  }
}