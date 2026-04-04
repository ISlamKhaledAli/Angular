import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../Models/course.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  constructor(private http: HttpClient) {}

  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${environment.apiUrl}/courses`);
  }

  getCoursesByCategoryID(catID: number): Observable<Course[]> {
    return this.http.get<Course[]>(`${environment.apiUrl}/courses?categoryId=${catID}`);
  }

  getCourseByID(cID: number): Observable<Course> {
    return this.http.get<Course>(`${environment.apiUrl}/courses/${cID}`);
  }

  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(`${environment.apiUrl}/courses`, course);
  }
}
