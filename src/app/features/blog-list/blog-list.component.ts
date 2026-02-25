import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BlogService } from '../../shared/services/blog.service';
import { BlogPost } from '../../shared/models/blog-post.model';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.scss'
})
export class BlogListComponent implements OnInit {
  posts: BlogPost[] = [];
  currentCategory: string | null = null;
  pageTitle = 'Tin tức nổi bật';

  constructor(
    private blogService: BlogService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.currentCategory = params.get('category');

      if (this.currentCategory) {
        this.pageTitle = this.currentCategory === 'software' ? 'Chủ đề Phần mềm' :
          this.currentCategory === 'security' ? 'Chủ đề Bảo mật' : 'Tất cả bài viết';
        this.blogService.getPostsByCategory(this.currentCategory).subscribe(data => {
          this.posts = data;
        });
      } else {
        this.pageTitle = 'Tin tức nổi bật';
        this.blogService.getAllPosts().subscribe(data => {
          this.posts = data;
        });
      }
    });
  }
}
