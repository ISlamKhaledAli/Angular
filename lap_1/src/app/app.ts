import { Component, signal } from '@angular/core';
import { Student } from './student/student';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Student, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lap_1');
}
