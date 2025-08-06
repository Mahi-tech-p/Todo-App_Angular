// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-todo-list',
//   imports: [],
//   templateUrl: './todo-list.html',
//   styleUrl: './todo-list.css'
// })
// export class TodoList {

// }
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
})
export class TodoList {
  newTask: string = '';
  todos: Todo[] = [];
  ngOnInit() {
    this.loadTasks();
  }
  loadTasks() {
    const stored = localStorage.getItem('todos');
    if (stored) {
      this.todos = JSON.parse(stored);
    }
  }
  saveTasks() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
  addTask() {
    const text = this.newTask.trim();
    if (!text) return;

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    this.todos.push(newTodo);

    this.saveTasks();
    this.newTask = '';
  }
  deleteTask(id: number) {
    this.todos = this.todos.filter((task) => task.id !== id);
    this.saveTasks();
  }
  toggleComplete(task: Todo) {
    task.completed = !task.completed;
    this.saveTasks();
  }
}
