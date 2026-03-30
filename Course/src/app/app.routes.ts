import { Routes } from '@angular/router';
import { HomeComponent } from './Component/home/home';
import { AboutUsComponent } from './Component/about-us/about-us';
import { ContactUsComponent } from './Component/contact-us/contact-us';
import { OrderComponent } from './Component/order/order';
import { NotFoundComponent } from './Component/not-found/not-found';

export const routes: Routes = [
  { path: 'home', component: HomeComponent, title: 'Home' },
  { path: 'about-us', component: AboutUsComponent, title: 'About Us' },
  { path: 'contact-us', component: ContactUsComponent, title: 'Contact Us' },
  { path: 'courses', component: OrderComponent, title: 'Courses' },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found' }
];
