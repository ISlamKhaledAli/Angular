import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../Models/category.model';
import { Course } from '../../Models/course.model';
import { CoursesComponent } from '../courses/courses';
import { CoursesService } from '../../Services/courses.service';
import { CategoriesService } from '../../Services/categories.service';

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
  selectedCategoryId: number = 0;
  totalPrice: number = 0;
  categories: Category[] = [];

  constructor(
    private coursesService: CoursesService,
    private categoriesService: CategoriesService
  ) {}

  ngOnInit(): void {
    this.categories = this.categoriesService.getAllCategories();
  }

  get filteredCourses(): Course[] {
    return this.coursesService.getCoursesByCatID(this.selectedCategoryId);
  }

  onTotalChanged(newTotal: number) {
    this.totalPrice = newTotal;
  }
}
