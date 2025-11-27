import { Observable } from 'rxjs';

export function render(view$: Observable<string>, container: HTMLElement): void {
  view$.subscribe({
    next: (html) => {
      container.innerHTML = html;
    },
    error: (error) => {
      console.error('Error in Observable chain:', error);
    }
  });
}