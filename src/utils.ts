export function formatDate(date: Date | string): string {
  if (!date) return '';

  const dateObj = typeof date === 'string' ? new Date(date) : date;

  const monthNames = [
    'January', 'February', 'March',
    'April', 'May', 'June', 'July',
    'August', 'September', 'October',
    'November', 'December'
  ];

  const day = dateObj.getDate();
  const monthIndex = dateObj.getMonth();
  const year = dateObj.getFullYear();

  return `${day} ${monthNames[monthIndex]}, ${year}`;
}

/**
 * Get data attribute value from class name pattern
 * e.g., "data-filter-all" -> { filter: "all" }
 */
export function parseDataClass(element: Element, attrName: string): string | null {
  const prefix = `data-${attrName}-`;
  const classList = Array.from(element.classList);
  
  for (const className of classList) {
    if (className.startsWith(prefix)) {
      return className.substring(prefix.length);
    }
  }
  
  return null;
}