import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderComponent } from './order';
import { CoursesService } from '../../Services/courses.service';
import { CategoriesService } from '../../Services/categories.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('OrderComponent', () => {
  let component: OrderComponent;
  let fixture: ComponentFixture<OrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        OrderComponent,
        HttpClientTestingModule,
        FormsModule,
        BrowserAnimationsModule
      ],
      providers: [CoursesService, CategoriesService]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load categories on init', () => {
    expect(component.categories.length).toBeGreaterThan(0);
  });
});
