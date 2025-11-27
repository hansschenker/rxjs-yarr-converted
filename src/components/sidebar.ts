import { combineLatest, map, shareReplay } from 'rxjs';
import type { Observable } from 'rxjs';
import * as FilterWidget from './sidebar-feed-filter';
import * as FetchWidget from './sidebar-fetch-n-add-widget';
import * as FeedList from './sidebar-feed-list';

function sidebarView(
  filterWidget: string,
  fetchWidget: string,
  feedList: string
): string {
  return `
    <div class="sidebar-container">
      <div class="sidebar-brand">
        <h2 class="sidebar-brand">Yarr</h2>
      </div>
      ${filterWidget}
      ${fetchWidget}
      ${feedList}
    </div>
  `;
}

export interface FeedFilters {
  read?: boolean;
  feedUrl?: string | null;
}

export function feedFilters$(): Observable<FeedFilters> {
  return combineLatest([
    FilterWidget.feedFilters$(),
    FeedList.selectedFeedUrl$()
  ]).pipe(
    map(([readFilter, feedUrl]) => {
      const filters: FeedFilters = { ...readFilter };
      if (feedUrl) {
        filters.feedUrl = feedUrl;
      }
      return filters;
    }),
    shareReplay(1)
  );
}

export function render$(): Observable<string> {
  return combineLatest([
    FilterWidget.render$(),
    FetchWidget.render$(),
    FeedList.render$()
  ]).pipe(
    map(([filterWidget, fetchWidget, feedList]) =>
      sidebarView(filterWidget, fetchWidget, feedList)
    )
  );
}