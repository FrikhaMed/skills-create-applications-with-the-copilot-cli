#!/usr/bin/env node
'use strict';

const USAGE = 'Usage: node src/calculator.js <number> <+|-|*|/> <number>';

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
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
    default:
      throw new Error(`Unsupported operation "${operator}".`);
  }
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

module.exports = { calculate };
