import {
  from,
  mergeMap,
  map,
  catchError,
  of,
  shareReplay,
  tap
} from 'rxjs';
import type { Observable } from 'rxjs';
import { FeedsStorage, PostsStorage } from '../storage';

const DEFAULT_FEED_URLS = [
  'https://hacks.mozilla.org/category/es6-in-depth/feed/',
];

interface FeedResponse {
  status: string;
  feed: {
    url: string;
    title: string;
    link: string;
    description: string;
    image: string;
  };
  items: Array<{
    title: string;
    pubDate: string;
    link: string;
    guid: string;
    author: string;
    thumbnail: string;
    description: string;
    content: string;
    enclosure: any;
    categories: string[];
  }>;
}

function fetchFeed(url: string): Promise<FeedResponse> {
  return fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
  ).then(res => res.json());
}

function addPostToStorage(post: any, feedUrl: string): void {
  const existingPost = PostsStorage.get(p => p.link === post.link);

  if (!existingPost) {
    PostsStorage.add({
      link: post.link,
      title: post.title,
      author: post.author,
      publishedDate: new Date(post.pubDate), // rss2json uses pubDate
      categories: post.categories || [],
      read: false,
      feedUrl: feedUrl,
      content: post.content,
      contentSnippet: post.description // rss2json uses description for snippet
    });
  }
}

export function addFeed$(feedUrl: string): Observable<string> {
  return from(fetchFeed(feedUrl)).pipe(
    mergeMap(data => {
      if (data.status !== 'ok') {
        throw new Error('Failed to fetch feed');
      }

      const feed = data.feed;

      // Check if feed already exists
      const existingFeed = FeedsStorage.get(f => f.url === feed.url); // rss2json uses url

      if (!existingFeed) {
        FeedsStorage.add({
          url: feed.url,
          name: feed.title,
          source: feed.link,
          description: feed.description
        });
      }

      // Add posts
      data.items.forEach(entry => {
        addPostToStorage(entry, feed.url);
      });

      return of(`Successfully added feed: ${feed.title}`);
    }),
    catchError(error => {
      console.error('Error adding feed:', error);
      throw error;
    })
  );
}

export function fetchAllFeeds$(): Observable<string> {
  const feeds = FeedsStorage.getAll();

  return from(feeds).pipe(
    mergeMap(feed =>
      from(fetchFeed(feed.url)).pipe(
        tap(data => {
          if (data.status === 'ok') {
            data.items.forEach(entry => {
              addPostToStorage(entry, feed.url);
            });
          }
        }),
        map(() => `Updated feed: ${feed.name}`),
        catchError(error => {
          console.error(`Error fetching feed ${feed.name}:`, error);
          return of(`Failed to update: ${feed.name}`);
        })
      )
    )
  );
}

// Initialize default feeds if storage is empty
export function initializeDefaultFeeds(): void {
  if (FeedsStorage.count() === 0) {
    from(DEFAULT_FEED_URLS).pipe(
      mergeMap(url => addFeed$(url))
    ).subscribe({
      next: (msg) => console.log(msg),
      error: (err) => console.error('Error initializing feeds:', err)
    });
  }
}

// Reactive feeds observable
export const feeds$ = FeedsStorage.observe().pipe(
  shareReplay(1)
);

// Delete feed and cascade delete posts
export function deleteFeed(feedUrl: string): void {
  FeedsStorage.delete(f => f.url === feedUrl);
  PostsStorage.delete(p => p.feedUrl === feedUrl);
}