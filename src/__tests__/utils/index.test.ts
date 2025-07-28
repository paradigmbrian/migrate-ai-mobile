import {
  isValidEmail,
  isValidAge,
  isValidName,
  formatDate,
  calculateProgress,
  getPriorityColor,
  getPriorityLabel,
  capitalize,
  truncate,
} from '../../utils';

describe('Validation Utils', () => {
  describe('isValidEmail', () => {
    it('should return true for valid email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
      expect(isValidEmail('test+tag@example.org')).toBe(true);
    });

    it('should return false for invalid email addresses', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('')).toBe(false);
    });
  });

  describe('isValidAge', () => {
    it('should return true for valid ages', () => {
      expect(isValidAge(0)).toBe(true);
      expect(isValidAge(25)).toBe(true);
      expect(isValidAge(120)).toBe(true);
    });

    it('should return false for invalid ages', () => {
      expect(isValidAge(-1)).toBe(false);
      expect(isValidAge(121)).toBe(false);
      expect(isValidAge(150)).toBe(false);
    });
  });

  describe('isValidName', () => {
    it('should return true for valid names', () => {
      expect(isValidName('John')).toBe(true);
      expect(isValidName('Mary Jane')).toBe(true);
      expect(isValidName("O'Connor")).toBe(true);
    });

    it('should return false for invalid names', () => {
      expect(isValidName('')).toBe(false);
      expect(isValidName('A')).toBe(false);
      expect(isValidName('a'.repeat(51))).toBe(false);
    });
  });
});

describe('Formatting Utils', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2023-12-25');
      expect(formatDate(date)).toBe('December 25, 2023');
    });
  });

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('WORLD')).toBe('World');
      expect(capitalize('test string')).toBe('Test string');
    });
  });

  describe('truncate', () => {
    it('should truncate long strings', () => {
      expect(truncate('Hello World', 5)).toBe('Hello...');
      expect(truncate('Short', 10)).toBe('Short');
      expect(truncate('', 5)).toBe('');
    });
  });
});

describe('Progress Utils', () => {
  describe('calculateProgress', () => {
    it('should calculate progress correctly', () => {
      const items = [
        { id: '1', isCompleted: true },
        { id: '2', isCompleted: false },
        { id: '3', isCompleted: true },
      ] as any[];

      expect(calculateProgress(items)).toBe(67);
    });

    it('should return 0 for empty array', () => {
      expect(calculateProgress([])).toBe(0);
    });

    it('should return 100 for all completed items', () => {
      const items = [
        { id: '1', isCompleted: true },
        { id: '2', isCompleted: true },
      ] as any[];

      expect(calculateProgress(items)).toBe(100);
    });
  });
});

describe('Priority Utils', () => {
  describe('getPriorityColor', () => {
    it('should return correct colors for priorities', () => {
      expect(getPriorityColor('critical')).toBe('#EF4444');
      expect(getPriorityColor('high')).toBe('#F59E0B');
      expect(getPriorityColor('medium')).toBe('#3B82F6');
      expect(getPriorityColor('low')).toBe('#10B981');
    });
  });

  describe('getPriorityLabel', () => {
    it('should return capitalized priority labels', () => {
      expect(getPriorityLabel('critical')).toBe('Critical');
      expect(getPriorityLabel('high')).toBe('High');
      expect(getPriorityLabel('medium')).toBe('Medium');
      expect(getPriorityLabel('low')).toBe('Low');
    });
  });
});
