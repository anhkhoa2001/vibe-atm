export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    publishDate: string;
    category: 'software' | 'security' | 'general';
    tags: string[];
    imageUrl: string;
    readTime: number; // in minutes
}
