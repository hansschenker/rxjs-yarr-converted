import { fromEvent, Observable, filter, map, share } from 'rxjs';

// Modern event delegation using closest() API
const body = document.body;

const clicks$ = fromEvent<MouseEvent>(body, 'click').pipe(share());
const keyups$ = fromEvent<KeyboardEvent>(body, 'keyup').pipe(share());

/**
 * Modern event delegation using Element.closest()
 * This is more reliable than classList checking
 */
export function clicksBySelector$<T extends Element = Element>(
  selector: string
): Observable<T> {
  return clicks$.pipe(
    map(event => (event.target as Element).closest<T>(selector)),
    filter((element): element is T => element !== null)
  );
}

export function keyupsBySelector$<T extends Element = Element>(
  selector: string
): Observable<{ element: T; event: KeyboardEvent }> {
  return keyups$.pipe(
    map(event => ({
      element: (event.target as Element).closest<T>(selector),
      event
    })),
    filter((data): data is { element: T; event: KeyboardEvent } => 
      data.element !== null
    )
  );
}

/**
 * Get data attribute from element
 */
export function getDataAttribute(element: Element, attr: string): string | null {
  return element.getAttribute(`data-${attr}`);
}