import { describe, it, expect, beforeEach } from 'vitest';
import { formatDate, parseDataClass } from '../src/utils';

describe('Utils', () => {
  describe('formatDate', () => {
    it('should format a date object correctly', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toBe('15 January, 2024');
    });

    it('should format a date string correctly', () => {
      const formatted = formatDate('2024-03-20');
      expect(formatted).toContain('March');
      expect(formatted).toContain('2024');
    });

    it('should handle empty date', () => {
      const formatted = formatDate('');
      expect(formatted).toBe('');
    });
  });

  describe('parseDataClass', () => {
    it('should extract data attribute from class name', () => {
      const mockElement = document.createElement('div');
      mockElement.className = 'some-class data-filter-all another-class';
      
      const result = parseDataClass(mockElement, 'filter');
      expect(result).toBe('all');
    });

    it('should return null if no matching data class', () => {
      const mockElement = document.createElement('div');
      mockElement.className = 'some-class another-class';
      
      const result = parseDataClass(mockElement, 'filter');
      expect(result).toBeNull();
    });

    it('should handle multiple data attributes correctly', () => {
      const mockElement = document.createElement('div');
      mockElement.className = 'data-type-post data-filter-read';
      
      const filterResult = parseDataClass(mockElement, 'filter');
      const typeResult = parseDataClass(mockElement, 'type');
      
      expect(filterResult).toBe('read');
      expect(typeResult).toBe('post');
    });
  });
});