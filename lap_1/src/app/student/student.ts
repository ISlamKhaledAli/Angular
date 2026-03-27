import { Component } from '@angular/core';
import { Students } from '../models/student.model';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-student',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule, MatDividerModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  students: Students[] = [
    {
      id: 1,
      name: 'Islam',
      age: 20,
      photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop',
    },
    {
      id: 2,
      name: 'Khaled',
      age: 22,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
    },
    {
      id: 3,
      name: 'Ali',
      age: 21,
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop',
    },
  ];
}
