import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CourseService } from '../../Services/course.service';
import { Course } from '../../Models/course.model';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { DisableAfterClickDirective } from '../../Directive/disable-after-click';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    DisableAfterClickDirective
  ],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails implements OnInit {
  courseID: number = 0;
  course$: Observable<Course>;

  constructor(
    private activatedRoute: ActivatedRoute,
    private courseService: CourseService
  ) {
    this.course$ = this.activatedRoute.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        this.courseID = id;
        return this.courseService.getCourseByID(id);
      })
    );
  }

  ngOnInit(): void {}

  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
    }
  }
}
