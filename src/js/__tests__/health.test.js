// src/js/__tests__/health.test.js
import healthStatus from '../health';

describe('healthStatus', () => {
  test('should return "healthy" when health > 50', () => {
    expect(healthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
    expect(healthStatus({ name: 'Маг', health: 51 })).toBe('healthy');
  });

  test('should return "wounded" when health between 50 and 15 inclusive', () => {
    expect(healthStatus({ name: 'Маг', health: 50 })).toBe('wounded');
    expect(healthStatus({ name: 'Маг', health: 30 })).toBe('wounded');
    expect(healthStatus({ name: 'Маг', health: 15 })).toBe('wounded');
  });

  test('should return "critical" when health < 15', () => {
    expect(healthStatus({ name: 'Маг', health: 14 })).toBe('critical');
    expect(healthStatus({ name: 'Маг', health: 1 })).toBe('critical');
    expect(healthStatus({ name: 'Маг', health: 0 })).toBe('critical');
  });
});