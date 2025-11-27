import { combineLatest, map, Subject } from 'rxjs';
import type { Observable } from 'rxjs';
import * as Sidebar from './sidebar';
import * as PostsList from './posts-list';
import * as Reader from './reader';
// ...existing code...

import { getPostByLink } from '../models/posts';
// ...existing code...


function mainView(
  sidebar: string,
  postsList: string,
  reader: string
): string {
  return `
    <div id="container" class="container">
      <div class="surface">
        <div class="surface-container">
          <div class="content">
            <aside class="cover">${sidebar}</aside>
            <div class="reader">${reader}</div>
            <div class="wrapper">
              <div class="wrapper-container">${postsList}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function render$(): Observable<string> {
  const filters$ = Sidebar.feedFilters$();
  const readPostId$ = new Subject<number>();

  // map id -> Post | null so Reader gets the expected shape
  const readPost$ = readPostId$.pipe(
    map(id => getPostByLink(String(id)) ?? null)
  );

  return combineLatest([
    Sidebar.render$(),
    PostsList.render$(filters$),
    Reader.render$(readPost$)
  ]).pipe(
    map(([sidebar, postsList, reader]) =>
      mainView(sidebar, postsList, reader)
    )
  );
}