import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CourseService } from '../../Services/course.service';
import { CategoryService } from '../../Services/category.service';
import { Category } from '../../Models/category.model';

@Component({
  selector: 'app-add-course',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './add-course.html',
  styleUrls: ['./add-course.css']
})
export class AddCourseComponent implements OnInit {
  courseForm: FormGroup;
  categories: Category[] = [];
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private categoryService: CategoryService
  ) {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      instructor: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(1)]],
      seats: [0, [Validators.required, Validators.min(1)]],
      image: ['', [Validators.required]],
      categoryId: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe((cats) => {
      this.categories = cats;
    });
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      this.courseService.addCourse(this.courseForm.value).subscribe({
        next: (res) => {
          this.successMessage = 'Course added successfully!';
          this.courseForm.reset({
            price: 0,
            seats: 0
          });
          // Clear validation errors after reset
          Object.keys(this.courseForm.controls).forEach(key => {
            this.courseForm.get(key)?.setErrors(null);
          });
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err) => {
          console.error('Error adding course:', err);
        }
      });
    }
  }
}
