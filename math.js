/**
 * Math utilities for learning purposes
 * @file 'math.js'
 * @author '<Aman Thorat>'
 */

/**
 * Add two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */

export function add(a, b) {
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error("Add numbers only");
    }
    return a + b;
}

/**
 * Subtract two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 */

export function subtract(a,b) {
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error("Subtract numbers only");
    }
    return (a - b);
}

/**
 * Multiply two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 */

export function multiply(a,b) {
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error("Mutiply numbers only");
    }
    return (a * b);
}

/**
 * Divide two numbers
 * @param {number} a - Dividend
 * @param {number} b - Divisor
 * @returns {number} Quotient
 * @throws {Error} If b is zero
 */

export function divide(a,b) {
    if (b === 0) {
        throw new Error('Cannot divide by 0');
    }
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error("Divide numbers only");
    }
    return (a / b);
}

/**
 * Calculate power
 * @param {number} base - Base number
 * @param {number} exponent - exponent
 * @returns {number} Base raised to exponent
 */

export function power(base, exponent) {
    if ((typeof base !== 'number') || (typeof exponent !== 'number')) {
        throw new Error("Use power for numbers only");
    }

    return Math.pow(base, exponent);
}

/**
 * Calculate square root
 * @param {number} n - Base number
 * @returns {number} Square root
 * @throws {Error} If n is negative
 */

export function sqrt(n) {
    if (n < 0) {
        throw new Error('Cannot calculate square root of negative number');
    }
    if (typeof n !== 'number') {
        throw new Error("Square root with numbers only");
    }
    return Math.sqrt(n);
}

/**
 * Calculate factorial
 * @param {number} n -Number to calculate factorial of
 * @returns {number} Factorial of n
 * @throws {Error} If n is negative
 */

export function factorial(n) {
    if (n < 0) {
        throw new Error('Factorial not defined for negative number');
    }
    if (typeof n !== 'number') {
        throw new Error("Use factorial for numbers only");
    }
    if (!Number.isInteger(n)) {
        throw new Error('Factorial only able for integers');
    }
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++){
        result *= i;
    }
    return result;
}
