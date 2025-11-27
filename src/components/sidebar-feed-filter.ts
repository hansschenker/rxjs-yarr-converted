import { map, tap, startWith, shareReplay, of } from 'rxjs';
import type { Observable } from 'rxjs';
import { clicksBySelector$ } from '../events';
import { parseDataClass } from '../utils';

export function feedFilterView(): string {
  return `
    <ul class="sidebar-controls">
      <li class="sidebar-control filter-posts data-filter-all" data-filter="all">All</li>
      <li class="sidebar-control filter-posts active data-filter-unread" data-filter="unread">Unread</li>
      <li class="sidebar-control filter-posts data-filter-read" data-filter="read">Read</li>
    </ul>
  `;
}

export function feedFilters$(): Observable<{ read?: boolean }> {
  const clicks$ = clicksBySelector$<HTMLElement>('.filter-posts');

  // Handle UI active state
  clicks$.pipe(
    tap(element => {
      const active = document.querySelector('.filter-posts.active');
      if (active) {
        active.classList.remove('active');
      }
      element.classList.add('active');
    })
  ).subscribe();

  return clicks$.pipe(
    map(element => parseDataClass(element, 'filter')),
    startWith('unread'),
    map(filter => {
      const result: { read?: boolean } = {};

      if (filter === 'read') {
        result.read = true;
      } else if (filter === 'unread') {
        result.read = false;
      }
      // 'all' returns empty object (no filter)

      return result;
    }),
    shareReplay(1)
  );
}

export function render$(): Observable<string> {
  return of(feedFilterView());
}