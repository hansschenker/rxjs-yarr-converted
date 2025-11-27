import { combineLatest, map } from 'rxjs';
import type { Observable } from 'rxjs';
import { posts$ } from '../models/posts';
// import { clicksBySelector$ } from '../events';
import { formatDate } from '../utils';
import type { Post } from '../storage';
import type { FeedFilters } from './sidebar';

function postView(post: Post): string {
  return `
    <article class="post-item post">
      <header class="post-item-header">
        <h2 class="post-item-title">
          <a 
            class="post-title" 
            href="${post.link}" 
            data-post-link="${post.link}"
          >
            ${post.title}
          </a>
        </h2>
      </header>
      <section class="post-item-excerpt">
        ${post.contentSnippet || ''}
      </section>
      <footer class="post-item-footer">
        <ul class="post-item-meta-list">
          <li class="post-item-meta-item">
            <p>
              <a href="${post.link}">${post.author || 'Unknown'}</a>
            </p>
          </li>
          <li class="post-item-meta-item">
            <p>${formatDate(post.publishedDate)}</p>
          </li>
          <li class="post-item-meta-item">
            <p itemprop="articleSection">
              ${post.categories.join(', ')}
            </p>
          </li>
        </ul>
      </footer>
    </article>
  `;
}

function postsListView(posts: string[]): string {
  return `<section class="post-list">${posts.join('')}</section>`;
}

// ...existing code...
// {
// function readPost$(): Observable<Post | null> {
//   const clicks$ = clicksBySelector$<HTMLAnchorElement>('.post-title');

//   return clicks$.pipe(
//     tap(element => element.preventDefault()),
//     map(element => element.getAttribute('data-post-link')),
//     map(link => link ? (getPostByLink(link) ?? null) : null),
//     tap(post => {
//       if (post) {
//         markPostAsRead(post);
//       }
//     }),
//     startWith(null),
//     shareReplay(1)
//   );
// }
// }
// ...existing code...

function filterPosts(posts: Post[], filters: FeedFilters): Post[] {
  return posts.filter(post => {
    // Filter by read status
    if (filters.read !== undefined && post.read !== filters.read) {
      return false;
    }

    // Filter by feed URL
    if (filters.feedUrl && post.feedUrl !== filters.feedUrl) {
      return false;
    }

    return true;
  });
}

export function render$(filters$: Observable<FeedFilters>): Observable<string> {
  return combineLatest([posts$, filters$]).pipe(
    map(([posts, filters]) => filterPosts(posts, filters)),
    map(posts => posts.map(postView)),
    map(postViews => postsListView(postViews))
  );
}