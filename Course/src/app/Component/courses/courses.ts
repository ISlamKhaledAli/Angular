import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Course } from '../../Models/course.model';
import { DisableAfterClickDirective } from '../../Directive/disable-after-click';
import { DiscountPipe } from '../../Pipe/discount-pipe';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RouterModule,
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
  @Input() courses: Course[] = [];
  @Output() totalChanged = new EventEmitter<number>();

  private totalRegisteredPrice: number = 0;

  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
      this.totalRegisteredPrice += course.price;
      this.totalChanged.emit(this.totalRegisteredPrice);
    }
  }
}