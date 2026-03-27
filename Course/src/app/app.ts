import { Component, signal } from '@angular/core';
import { CoursesComponent } from './Component/courses/courses';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [CoursesComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Course');
}
