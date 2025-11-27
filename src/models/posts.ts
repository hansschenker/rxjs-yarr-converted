import { map, shareReplay } from 'rxjs';
import type { Observable } from 'rxjs';
import { PostsStorage } from '../storage';
import type { Post } from '../storage';

// Reactive posts observable - sorted by date
export const posts$: Observable<Post[]> = PostsStorage.observe().pipe(
  map(posts => 
    [...posts].sort((a, b) => {
      const dateA = new Date(a.publishedDate).getTime();
      const dateB = new Date(b.publishedDate).getTime();
      return dateB - dateA; // Newest first
    })
  ),
  shareReplay(1)
);

export function markPostAsRead(post: Post): void {
  PostsStorage.update(p => p.link === post.link, { read: true });
}

export function getPostByLink(link: string): Post | undefined {
  return PostsStorage.get(p => p.link === link);
}
// ...existing code...
// Use the shared Post type from storage to avoid duplicate incompatible definitions

// const POSTS: Post[] = [
//   { id: 1, title: 'Hello', content: 'World', link: '/p/1' },
//   // ...existing posts...
// ];

export function getPostById(id: number): Post | undefined {
  return PostsStorage.get(p => p.id === id);
}

// Example usage to prevent unused function error
// Remove or replace this with actual usage in your application
getPostById(1);

// ...existing code...
// ...existing code...