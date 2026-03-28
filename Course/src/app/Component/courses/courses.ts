import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Category } from '../../Models/category.model';
import { Course } from '../../Models/course.model';
import { DisableAfterClickDirective } from '../../Directive/disable-after-click';
import { DiscountPipe } from '../../Pipe/discount-pipe';

@Component({
  selector: 'app-courses',
  imports: [
    FormsModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatChipsModule,
    DisableAfterClickDirective,
    DiscountPipe
  ],
  templateUrl: './courses.html',
  styleUrls: ['./courses.css']
})
export class CoursesComponent {

  selectedCategoryId: number = 0;

  categories: Category[] = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Programming' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Business' }
  ];

  courses: Course[] = [
  {
    id: 1,
    title: 'Angular Basics',
    instructor: 'Ahmed',
    price: 100,
    seats: 3,
    image: 'https://picsum.photos/200?1',
    categoryId: 1
  },
  {
    id: 2,
    title: 'UI Design',
    instructor: 'Sara',
    price: 80,
    seats: 2,
    image: 'https://picsum.photos/200?2',
    categoryId: 2
  },
  {
    id: 3,
    title: 'Marketing 101',
    instructor: 'Ali',
    price: 60,
    seats: 0,
    image: 'https://picsum.photos/200?3',
    categoryId: 3
  },
  {
    id: 4,
    title: 'Business Basics',
    instructor: 'Mona',
    price: 120,
    seats: 5,
    image: 'https://picsum.photos/200?4',
    categoryId: 4
  },
  {
    id: 5,
    title: 'Advanced Angular',
    instructor: 'Omar',
    price: 150,
    seats: 1,
    image: 'https://picsum.photos/200?5',
    categoryId: 1
  }
];

  get filteredCourses() {
    if (this.selectedCategoryId === 0) return this.courses;
    return this.courses.filter(c => c.categoryId === this.selectedCategoryId);
  }

  getCategoryName(id: number): string {
    return this.categories.find(c => c.id === id)?.name || '';
  }

  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
    }
  }
}