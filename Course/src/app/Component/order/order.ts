import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../Models/category.model';
import { Course } from '../../Models/course.model';
import { CoursesComponent } from '../courses/courses';
import { CourseService } from '../../Services/course.service';
import { CategoryService } from '../../Services/category.service';
import { BehaviorSubject, combineLatest, Observable, of, switchMap } from 'rxjs';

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
export class OrderComponent implements OnInit {
  selectedCategoryId$ = new BehaviorSubject<number>(0);
  totalPrice: number = 0;
  categories: Category[] = [];
  filteredCourses$: Observable<Course[]>;

  constructor(
    private courseService: CourseService,
    private categoryService: CategoryService
  ) {
    this.filteredCourses$ = this.selectedCategoryId$.pipe(
      switchMap(id => {
        if (id === 0) {
          return this.courseService.getAllCourses();
        } else {
          return this.courseService.getCoursesByCategoryID(id);
        }
      })
    );
  }

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe((cats) => {
      this.categories = [{ id: 0, name: 'All' }, ...cats];
    });
  }

  onCategoryChange(id: number) {
    this.selectedCategoryId$.next(id);
  }

  onTotalChanged(newTotal: number) {
    this.totalPrice = newTotal;
  }
}
