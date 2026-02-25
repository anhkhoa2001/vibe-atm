import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private MOCK_POSTS: BlogPost[] = [
    {
      id: '1',
      title: 'Angular 17 và những tính năng mới đột phá',
      excerpt: 'Tìm hiểu về Control Flow thay thế NgIf, NgFor và Deferrable Views giúp tối ưu performance tuyệt vời trong Angular 17.',
      content: '<h2>Giới thiệu Angular 17</h2><p>Angular 17 mang đến một luồng gió mới với Control Flow block thay thế cho các structural directives truyền thống như <code>*ngIf</code> và <code>*ngFor</code>...</p><p>Hơn nữa, <b>Deferrable Views</b> (<code>@defer</code>) là một bước tiến lớn trong việc lết lazy-loading components dễ dàng hơn bao giờ hết.</p>',
      author: 'Khoa',
      publishDate: '2026-02-15T10:00:00Z',
      category: 'software',
      tags: ['Angular', 'Frontend', 'Web Dev'],
      imageUrl: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800&h=400',
      readTime: 5
    },
    {
      id: '2',
      title: 'Bảo mật ứng dụng Web: 10 lổ hổng phổ biến nhất (OWASP Top 10)',
      excerpt: 'Đừng đi code nếu chưa nắm vững 10 nguyên tắc bảo mật cơ bản này để tránh ứng dụng của bạn bị hack tơi bời.',
      content: '<h2>OWASP Top 10 là gì?</h2><p>OWASP công bố danh sách 10 rủi ro bảo mật ứng dụng web nghiêm trọng nhất. Bao gồm Broken Access Control, Cryptographic Failures, Injection...</p>',
      author: 'Khoa',
      publishDate: '2026-02-20T08:30:00Z',
      category: 'security',
      tags: ['Security', 'OWASP', 'Web App'],
      imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800&h=400',
      readTime: 8
    },
    {
      id: '3',
      title: 'Xây dựng UI tuyệt phẩm với SCSS và Glassmorphism',
      excerpt: 'Glassmorphism không chỉ là xu hướng, nó là nghệ thuật. Hướng dẫn chi tiết cách tạo hiệu ứng kính mờ (frosted glass) cực chuẩn.',
      content: '<h2>Glassmorphism UI</h2><p>Để tạo Glassmorphism, chúng ta cần dùng <code>backdrop-filter: blur()</code> kết hợp với nền semi-transparent và border mảnh.</p>',
      author: 'Khoa',
      publishDate: '2026-02-25T14:15:00Z',
      category: 'software',
      tags: ['CSS', 'SCSS', 'UI/UX', 'Design'],
      imageUrl: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=800&h=400',
      readTime: 4
    }
  ];

  constructor() { }

  getAllPosts(): Observable<BlogPost[]> {
    return of(this.MOCK_POSTS);
  }

  getPostsByCategory(category: string): Observable<BlogPost[]> {
    return of(this.MOCK_POSTS.filter(post => post.category === category));
  }

  getPostById(id: string): Observable<BlogPost | undefined> {
    return of(this.MOCK_POSTS.find(post => post.id === id));
  }

  addPost(postData: Partial<BlogPost>): void {
    const newPost: BlogPost = {
      id: (this.MOCK_POSTS.length + 1).toString(),
      title: postData.title || '',
      excerpt: postData.excerpt || '',
      content: postData.content || '',
      author: 'Khoa', // Default author for now
      publishDate: new Date().toISOString(),
      category: (postData.category as any) || 'general',
      tags: ['New', 'Community'], // Default tags
      imageUrl: postData.imageUrl || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800&h=400',
      readTime: Math.ceil((postData.content?.length || 0) / 1000) || 3 // rough estimate
    };

    // Add to beginning of array so it shows up first
    this.MOCK_POSTS.unshift(newPost);
  }
}
