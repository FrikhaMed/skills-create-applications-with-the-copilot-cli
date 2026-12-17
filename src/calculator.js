#!/usr/bin/env node
'use strict';

const USAGE = [
  'Usage: node src/calculator.js <number> <+|-|*|/|%|**> <number>',
  '       node src/calculator.js sqrt <number>',
].join('\n');

// Supported operations: addition (+), subtraction (-), multiplication (*), division (/),
// modulo (%), exponentiation (**), and square root (sqrt).
function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }

  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (right === 0) {
        throw new RangeError('Division by zero is not allowed.');
      }
      return left / right;
    case '%':
      return modulo(left, right);
    case '**':
      return power(left, right);
    default:
      throw new Error(`Unsupported operation "${operator}".`);
  }
}

function modulo(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
  if (b === 0) {
    throw new RangeError('Modulo by zero is not allowed.');
  }
  return a % b;
}

function power(base, exponent) {
  if (!Number.isFinite(base) || !Number.isFinite(exponent)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
  return base ** exponent;
}

function squareRoot(n) {
  if (!Number.isFinite(n)) {
    throw new TypeError('Operand must be a finite number.');
  }
  if (n < 0) {
    throw new RangeError('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(n);
}

function parseOperand(value) {
  if (value.trim() === '') {
    throw new TypeError('Operands must be finite numbers.');
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new TypeError('Operands must be finite numbers.');
  }
  return number;
}

function main(args) {
  if (args[0] === 'sqrt') {
    if (args.length !== 2) {
      throw new Error(USAGE);
    }
    console.log(squareRoot(parseOperand(args[1])));
    return;
  }

  if (args.length !== 3) {
    throw new Error(USAGE);
  }

  const left = parseOperand(args[0]);
  const right = parseOperand(args[2]);
  const result = calculate(left, args[1], right);
  console.log(result);
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate, modulo, power, squareRoot };
