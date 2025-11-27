import {
  map,
  startWith,
  scan,
  mergeMap,
  catchError,
  retry,
  tap,
  filter,
  shareReplay
} from 'rxjs';
import type { Observable } from 'rxjs';
import { clicksBySelector$, keyupsBySelector$ } from '../events';
import { fetchAllFeeds$, addFeed$ } from '../models/feeds';

function widgetView(inputVisible: boolean): string {
  const inputStyle = inputVisible
    ? 'display: inline-block;'
    : 'display: none;';

  return `
    <ul class="sidebar-controls">
      <li class="sidebar-control fetch-all-btn">Fetch All Feeds</li>
      <li class="sidebar-control new-feed-btn">
        Add New Feed
        <input 
          class="new-feed-input" 
          type="url" 
          required 
          placeholder="Enter feed URL..." 
          style="${inputStyle}"
        >
      </li>
    </ul>
  `;
}

export function render$(): Observable<string> {
  // Handle fetch all button
  const fetchClicks$ = clicksBySelector$('.fetch-all-btn');
  fetchClicks$.pipe(
    mergeMap(() => fetchAllFeeds$())
  ).subscribe({
    next: (msg) => console.log(msg),
    error: (err) => console.error('Error fetching feeds:', err)
  });

  // Handle add new feed
  const addKeyups$ = keyupsBySelector$<HTMLInputElement>('.new-feed-input').pipe(
    filter(({ event }) => event.key === 'Enter'),
    map(({ element }) => element.value),
    filter(url => url.trim().length > 0),
    tap(() => {
      const input = document.querySelector<HTMLInputElement>('.new-feed-input');
      if (input) {
        input.classList.remove('error');
        input.value = '';
      }
    }),
    mergeMap(url =>
      addFeed$(url).pipe(
        catchError(error => {
          const input = document.querySelector<HTMLInputElement>('.new-feed-input');
          if (input) {
            input.classList.add('error');
          }
          console.error('Error adding feed:', error);
          throw error;
        })
      )
    ),
    retry()
  );

  addKeyups$.subscribe({
    next: (msg) => console.log(msg)
  });

  // Toggle input visibility
  const toggleClicks$ = clicksBySelector$('.new-feed-btn');
  const inputVisible$ = toggleClicks$.pipe(
    scan(visible => !visible, false),
    startWith(false),
    shareReplay(1)
  );

  return inputVisible$.pipe(
    map(visible => widgetView(visible))
  );
}