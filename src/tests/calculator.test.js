'use strict';

const { calculate } = require('../calculator');

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
  ])('calculates %p %s %p as %p', (left, operator, right, expected) => {
    expect(calculate(left, operator, right)).toBe(expected);
  });

  test.each([
    [-2, '+', 3, 1],
    [-2, '-', -3, 1],
    [-4, '*', 2, -8],
    [-20, '/', 5, -4],
    [2.5, '+', 0.5, 3],
    [0, '*', 12, 0],
  ])('handles edge case %p %s %p as %p', (left, operator, right, expected) => {
    expect(calculate(left, operator, right)).toBe(expected);
  });

  test('throws when dividing by zero', () => {
    expect(() => calculate(20, '/', 0)).toThrow('Division by zero is not allowed.');
  });

  test.each([NaN, Infinity, -Infinity])('rejects non-finite left operand %p', (left) => {
    expect(() => calculate(left, '+', 1)).toThrow('Both operands must be finite numbers.');
  });

  test('rejects a non-finite right operand', () => {
    expect(() => calculate(1, '+', NaN)).toThrow('Both operands must be finite numbers.');
  });

  test('rejects unsupported operations', () => {
    expect(() => calculate(2, '%', 3)).toThrow('Unsupported operation "%"');
  });
});
