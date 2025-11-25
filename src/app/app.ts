import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { TaskInput } from './task-input/task-input';
import { TaskList } from './task-list/task-list';
import { Task } from './task.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TaskInput, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title ='AppTareas';

  tasks = signal<Task[]>([]);
  private Id = 1;

  addTask(description: string): void {
    const newTask: Task = {
      id: this.Id++,
      description: description,
    };
    this.tasks.update(currentTasks => [...currentTasks, newTask]);
    console.log('Tarea nueva:', description);
  }

  removeTaskFromState(id: number): void {
    this.tasks.update(currentTasks => currentTasks.filter(task => task.id !== id));
    console.log('Tarea eliminada con ID:', id);
  }
}