'use strict';

const { spawnSync } = require('node:child_process');
const { calculate, modulo, power, squareRoot } = require('../calculator');

const calculatorPath = require.resolve('../calculator');

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
    [17, '%', 5, 2],
    [5, '%', 2, 1],
    [2, '**', 3, 8],
  ])('calculates %p %s %p as %p', (left, operator, right, expected) => {
    expect(calculate(left, operator, right)).toBe(expected);
  });

  test.each([
    [-2, '+', 3, 1],
    [-2, '-', -3, 1],
    [-4, '*', 2, -8],
    [-20, '/', 5, -4],
    [-17, '%', 5, -2],
    [2.5, '+', 0.5, 3],
    [0, '*', 12, 0],
    [2, '**', -2, 0.25],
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
    expect(() => calculate(2, '?', 3)).toThrow('Unsupported operation "?"');
  });
});

describe('modulo', () => {
  test.each([
    [17, 5, 2],
    [5, 2, 1],
  ])('returns the remainder of %p divided by %p', (a, b, expected) => {
    expect(modulo(a, b)).toBe(expected);
  });

  test('throws when the divisor is zero', () => {
    expect(() => modulo(17, 0)).toThrow('Modulo by zero is not allowed.');
  });

  test('rejects non-finite operands', () => {
    expect(() => modulo(Infinity, 2)).toThrow('Both operands must be finite numbers.');
  });
});

describe('power', () => {
  test.each([
    [3, 4, 81],
    [2, 3, 8],
  ])('raises %p to the power of %p', (base, exponent, expected) => {
    expect(power(base, exponent)).toBe(expected);
  });

  test('supports zero and negative exponents', () => {
    expect(power(5, 0)).toBe(1);
    expect(power(2, -3)).toBe(0.125);
  });

  test('rejects non-finite operands', () => {
    expect(() => power(2, Infinity)).toThrow('Both operands must be finite numbers.');
  });
});

describe('squareRoot', () => {
  test.each([
    [0, 0],
    [9, 3],
    [2.25, 1.5],
    [16, 4],
  ])('returns the square root of %p as %p', (value, expected) => {
    expect(squareRoot(value)).toBe(expected);
  });

  test('throws for negative numbers', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number is not allowed.');
  });

  test('rejects non-finite inputs', () => {
    expect(() => squareRoot(Infinity)).toThrow('Operand must be a finite number.');
  });
});

describe('calculator CLI', () => {
  test.each([
    [['5', '%', '2'], '1\n'],
    [['2', '**', '3'], '8\n'],
    [['sqrt', '16'], '4\n'],
  ])('prints the result for %p', (args, expected) => {
    const result = spawnSync(process.execPath, [calculatorPath, ...args], { encoding: 'utf8' });

    expect(result.status).toBe(0);
    expect(result.stdout).toBe(expected);
    expect(result.stderr).toBe('');
  });

  test('reports an error for a negative square root', () => {
    const result = spawnSync(process.execPath, [calculatorPath, 'sqrt', '-1'], { encoding: 'utf8' });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Square root of a negative number is not allowed.');
  });
});
