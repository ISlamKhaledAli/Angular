import { Component } from '@angular/core';
import { Icourse } from '../../Models/course.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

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
    MatChipsModule
  ],
  templateUrl: './courses.html',
  styleUrls: ['./courses.css']
})
export class CoursesComponent {

  selectedCategory: string = 'All';

  courses: Icourse[] = [
    {
      id: 1,
      title: 'Angular Basics',
      instructor: 'Ahmed',
      price: 100,
      seats: 3,
      image: 'https://picsum.photos/200?1',
      catId: 1,
      category: 'Programming'
    },
    {
      id: 2,
      title: 'UI Design',
      instructor: 'Sara',
      price: 80,
      seats: 2,
      image: 'https://picsum.photos/200?2',
      catId: 2,
      category: 'Design'
    },
    {
      id: 3,
      title: 'Marketing 101',
      instructor: 'Ali',
      price: 60,
      seats: 0,
      image: 'https://picsum.photos/200?3',
      catId: 3,
      category: 'Marketing'
    },
    {
      id: 4,
      title: 'Business Basics',
      instructor: 'Mona',
      price: 120,
      seats: 5,
      image: 'https://picsum.photos/200?4',
      catId: 4,
      category: 'Business'
    },
    {
      id: 5,
      title: 'Advanced Angular',
      instructor: 'Omar',
      price: 150,
      seats: 1,
      image: 'https://picsum.photos/200?5',
      catId: 1,
      category: 'Programming'
    }
  ];

  register(course: Icourse) {
    if (course.seats > 0) {
      course.seats--;
    }
  }

  get filteredCourses() {
    if (this.selectedCategory === 'All') {
      return this.courses;
    }
    return this.courses.filter(c => c.category === this.selectedCategory);
  }
}