import { Component } from '@angular/core';
import {  RouterModule, RouterOutlet } from '@angular/router';
import { TodoList } from './pages/todo-list/todo-list';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
