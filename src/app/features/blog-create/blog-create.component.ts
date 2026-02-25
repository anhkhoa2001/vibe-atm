import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { BlogService } from '../../shared/services/blog.service';

@Component({
  selector: 'app-blog-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuillModule, RouterModule],
  templateUrl: './blog-create.component.html',
  styleUrl: './blog-create.component.scss'
})
export class BlogCreateComponent {
  postForm: FormGroup;
  isSubmitting = false;

  quillConfig = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
      ['blockquote', 'code-block'],
      [{ 'header': 1 }, { 'header': 2 }],               // custom button values
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'script': 'sub' }, { 'script': 'super' }],      // superscript/subscript
      [{ 'indent': '-1' }, { 'indent': '+1' }],          // outdent/indent
      [{ 'direction': 'rtl' }],                         // text direction
      [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
      [{ 'font': [] }],
      [{ 'align': [] }],
      ['clean'],                                         // remove formatting button
      ['link', 'image', 'video']                         // link and image, video
    ]
  };

  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private router: Router
  ) {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      category: ['software', Validators.required],
      imageUrl: ['', Validators.required],
      excerpt: ['', [Validators.required, Validators.maxLength(200)]],
      content: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formValue = this.postForm.value;

    // Simulate API Call Delay
    setTimeout(() => {
      this.blogService.addPost({
        title: formValue.title,
        category: formValue.category,
        imageUrl: formValue.imageUrl,
        excerpt: formValue.excerpt,
        content: formValue.content,
        // Optional attributes that Service will handle, but providing here if needed
      });

      this.isSubmitting = false;
      this.router.navigate(['/']); // Redirect to home on success
    }, 800);
  }

  // Getters for form controls to simplify HTML
  get f() { return this.postForm.controls; }
}
