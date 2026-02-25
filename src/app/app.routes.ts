import { Routes } from '@angular/router';
import { BlogListComponent } from './features/blog-list/blog-list.component';
import { BlogDetailComponent } from './features/blog-detail/blog-detail.component';
import { BlogCreateComponent } from './features/blog-create/blog-create.component';

export const routes: Routes = [
    { path: '', component: BlogListComponent }, // Home
    { path: 'category/:category', component: BlogListComponent }, // Category filter
    { path: 'create-post', component: BlogCreateComponent }, // Create Post
    { path: 'post/:id', component: BlogDetailComponent }, // Post Detail
    { path: '**', redirectTo: '' } // Fallback
];
