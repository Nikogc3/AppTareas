import { Component, Input, Output, EventEmitter} from '@angular/core';
import { Task } from '../task.interface';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  @Input({ required: true }) tasks: Task[] = [];
  
  @Output() taskRemoved = new EventEmitter<number>();

  removeTask(id: number): void {
    this.taskRemoved.emit(id);
  }
}
