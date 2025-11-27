import { Observable, fromEvent, merge, startWith, map, shareReplay } from 'rxjs';

export interface Feed {
  url: string;
  name: string;
  source: string;
  description: string;
}


export interface Post {
    id?: number;
  link: string;
  title: string;
  author: string;
  publishedDate: Date;
  categories: string[];
  read: boolean;
  feedUrl: string;
  content?: string;
  contentSnippet?: string;
}

class LocalStorage<T> {
  private storageKey: string;
  private changes$: Observable<T[]>;

  constructor(storageKey: string) {
    this.storageKey = storageKey;
    
    // Create observable that emits when storage changes
    this.changes$ = merge(
      fromEvent<StorageEvent>(window, 'storage').pipe(
        map(() => this.getAll())
      ),
      // Custom event for same-window changes
      fromEvent<CustomEvent>(window, `storage-${storageKey}`).pipe(
        map(() => this.getAll())
      )
    ).pipe(
      startWith(this.getAll()),
      shareReplay(1)
    );
  }

  getAll(): T[] {
    const data = localStorage.getItem(this.storageKey);
    if (!data) return [];
    
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  add(item: T): void {
    const items = this.getAll();
    items.push(item);
    this.save(items);
  }

  update(predicate: (item: T) => boolean, updates: Partial<T>): void {
    const items = this.getAll();
    const updated = items.map(item => 
      predicate(item) ? { ...item, ...updates } : item
    );
    this.save(updated);
  }

  delete(predicate: (item: T) => boolean): void {
    const items = this.getAll();
    const filtered = items.filter(item => !predicate(item));
    this.save(filtered);
  }

  get(predicate: (item: T) => boolean): T | undefined {
    return this.getAll().find(predicate);
  }

  count(): number {
    return this.getAll().length;
  }

  clear(): void {
    localStorage.removeItem(this.storageKey);
    this.notifyChange();
  }

  observe(): Observable<T[]> {
    return this.changes$;
  }

  private save(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.notifyChange();
  }

  private notifyChange(): void {
    // Dispatch custom event for same-window changes
    window.dispatchEvent(new CustomEvent(`storage-${this.storageKey}`));
  }
}

// Create storage instances
export const FeedsStorage = new LocalStorage<Feed>('yarr-feeds');
export const PostsStorage = new LocalStorage<Post>('yarr-posts');

// Cascading delete: when a feed is deleted, delete all its posts
export function setupCascadingDelete(): void {
  // This will be handled in the feeds model
}