import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../Models/category.model';
import { Course } from '../../Models/course.model';
import { CoursesComponent } from '../courses/courses';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatIconModule,
    CoursesComponent
  ],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class OrderComponent {
  selectedCategoryId: number = 0;
  totalPrice: number = 0;

  categories: Category[] = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Programming' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Business' }
  ];

  courses: Course[] = [
    { id: 1, title: 'Angular Basics', instructor: 'Ahmed', price: 100, seats: 3, image: 'https://picsum.photos/200?1', categoryId: 1 },
    { id: 2, title: 'UI Design', instructor: 'Sara', price: 80, seats: 2, image: 'https://picsum.photos/200?2', categoryId: 2 },
    { id: 3, title: 'Marketing 101', instructor: 'Ali', price: 60, seats: 0, image: 'https://picsum.photos/200?3', categoryId: 3 },
    { id: 4, title: 'Business Basics', instructor: 'Mona', price: 120, seats: 5, image: 'https://picsum.photos/200?4', categoryId: 4 },
    { id: 5, title: 'Advanced Angular', instructor: 'Omar', price: 150, seats: 1, image: 'https://picsum.photos/200?5', categoryId: 1 }
  ];

  get filteredCourses() {
    if (this.selectedCategoryId === 0) return this.courses;
    return this.courses.filter(c => c.categoryId === this.selectedCategoryId);
  }

  onTotalChanged(newTotal: number) {
    this.totalPrice = newTotal;
  }
}
