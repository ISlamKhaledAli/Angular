import { Injectable } from '@angular/core';
import { Category } from '../Models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private categories: Category[] = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Programming' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Business' }
  ];

  getAllCategories(): Category[] {
    return this.categories;
  }
}
