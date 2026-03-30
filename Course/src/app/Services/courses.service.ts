import { Injectable } from '@angular/core';
import { Course } from '../Models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private courses: Course[] = [
    { id: 1, title: 'Angular Basics', instructor: 'Ahmed', price: 100, seats: 3, image: 'https://picsum.photos/200?1', categoryId: 1 },
    { id: 2, title: 'UI Design', instructor: 'Sara', price: 80, seats: 2, image: 'https://picsum.photos/200?2', categoryId: 2 },
    { id: 3, title: 'Marketing 101', instructor: 'Ali', price: 60, seats: 0, image: 'https://picsum.photos/200?3', categoryId: 3 },
    { id: 4, title: 'Business Basics', instructor: 'Mona', price: 120, seats: 5, image: 'https://picsum.photos/200?4', categoryId: 4 },
    { id: 5, title: 'Advanced Angular', instructor: 'Omar', price: 150, seats: 1, image: 'https://picsum.photos/200?5', categoryId: 1 }
  ];

  getAllCourses(): Course[] {
    return this.courses;
  }

  getCoursesByCatID(catID: number): Course[] {
    if (catID === 0) return this.courses;
    return this.courses.filter(c => c.categoryId === catID);
  }

  getCourseByID(courseID: number): Course | undefined {
    return this.courses.find(c => c.id === courseID);
  }
}
