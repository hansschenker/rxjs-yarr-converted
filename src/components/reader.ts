import { merge, map, shareReplay } from 'rxjs';
import type { Observable } from 'rxjs';
import { clicksBySelector$ } from '../events';
import { formatDate } from '../utils';
import type { Post } from '../storage';

function readerView(post: Post | null): string {
  if (!post) return '';

  return `
    <section class="post-container post-reader">
      <span class="close-reader-btn">‹</span>
      <header class="post-header">
        <ul class="post-meta-list">
          <li class="post-meta-item">
            <p>${formatDate(post.publishedDate)}</p>
          </li>
          <li class="post-meta-item">
            <p itemprop="articleSection">
              ${post.categories.join(', ')}
            </p>
          </li>
        </ul>
        <h1 itemprop="name headline" class="post-title">
          <a href="${post.link}" title="${post.title}">${post.title}</a>
        </h1>
      </header>
      <div class="post-body">
        ${post.content || post.contentSnippet || ''}
      </div>
    </section>
  `;
}

export function render$(readPost$: Observable<Post | null>): Observable<string> {
  const closeClicks$ = clicksBySelector$('.close-reader-btn').pipe(
    map(() => null)
  );

  return merge(readPost$, closeClicks$).pipe(
    map(post => readerView(post)),
    shareReplay(1)
  );
}