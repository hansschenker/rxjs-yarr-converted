import { map, tap, startWith, shareReplay } from 'rxjs';
import type { Observable } from 'rxjs';
import { feeds$ } from '../models/feeds';
import { clicksBySelector$ } from '../events';
import type { Feed } from '../storage';

function feedItemView(feed: Feed, extraClasses = ''): string {
  return `
    <li class="sidebar-feedlist-item">
      <a 
        class="${extraClasses} sidebar-feed" 
        href="${feed.url}" 
        data-feed-url="${feed.url}"
      >
        ${feed.name}
      </a>
    </li>
  `;
}

function feedListView(feeds: Feed[]): string {
  const allItem = feedItemView(
    { url: 'all-feeds', name: 'All', source: '', description: '' },
    'active'
  );

  const feedItems = feeds.map(feed => feedItemView(feed)).join('');

  return `<ul class="sidebar-feedlist">${allItem}${feedItems}</ul>`;
}

// ensure clicks on .sidebar-feed don't navigate
if (typeof window !== 'undefined') {
  document.addEventListener('click', (ev) => {
    const anchor = (ev.target as Element).closest('.sidebar-feed') as HTMLAnchorElement | null;
    if (anchor) ev.preventDefault();
  });
}

export function selectedFeedUrl$(): Observable<string | null> {
  // clicksBySelector$ emits the anchor element (not the event)
  const clicks$ = clicksBySelector$<HTMLAnchorElement>('.sidebar-feed');

  // Handle UI active state
  clicks$.pipe(
    tap((element) => {
      // element is an HTMLAnchorElement — can't call preventDefault here
      const active = document.querySelector('.sidebar-feed.active');
      if (active) {
        active.classList.remove('active');
      }
      element.classList.add('active');
    })
  ).subscribe();

  return clicks$.pipe(
    map(element => {
      const feedUrl = element.getAttribute('data-feed-url');
      return feedUrl === 'all-feeds' ? null : feedUrl;
    }),
    startWith(null),
    shareReplay(1)
  );
}

export function render$(): Observable<string> {
  return feeds$.pipe(
    map(feeds => feedListView(feeds))
  );
}