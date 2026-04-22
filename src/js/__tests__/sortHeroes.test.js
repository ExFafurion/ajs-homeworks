// src/js/__tests__/sortHeroes.test.js
import sortHeroes from '../sortHeroes';

describe('sortHeroes', () => {
  test('should sort heroes by health in descending order', () => {
    const input = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    const result = sortHeroes(input);
    expect(result).toEqual(expected);
    // Проверяем, что исходный массив не мутировал
    expect(input).not.toBe(result);
    expect(input).toEqual([
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ]);
  });

  test('should work with empty array', () => {
    expect(sortHeroes([])).toEqual([]);
  });

  test('should work with single hero', () => {
    const input = [{ name: 'маг', health: 100 }];
    expect(sortHeroes(input)).toEqual([{ name: 'маг', health: 100 }]);
  });

  test('should handle equal health values', () => {
    const input = [
      { name: 'воин', health: 50 },
      { name: 'лучник', health: 50 },
    ];
    const result = sortHeroes(input);
    expect(result).toHaveLength(2);
    expect(result[0].health).toBe(50);
    expect(result[1].health).toBe(50);
  });
});