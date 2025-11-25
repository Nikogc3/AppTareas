import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  imports: [ FormsModule],
  templateUrl: './task-input.html',
  styleUrl: './task-input.css',
})

export class TaskInput {

  TaskDescription: string = '';

  @Output() taskAdded = new EventEmitter<string>();

  addTask(): void {
    if (this.TaskDescription.trim()) {
  
      this.taskAdded.emit(this.TaskDescription.trim());
      this.TaskDescription = '';
    }
  }
}
