/**
 * Native Node.js testing suite for Lab2
 * @file 'test.js'
 * @author <Aman Thorat>
 */


import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as math from './math.js';
import * as strings from './strings.js';
import * as arrays from './arrays.js';

describe('Math Module', () => {
    describe('Basic arithmetic', () => {
        it('should add two numbers correctly', () => {
            assert.equal(math.add(5,3), 8);
        });
        it('should throw error when dividing by zero', () => {
            assert.throws(() => math.divide(10,0), /Cannot divide by 0/);
        });

        it('should throw error when adding strings', () => {
            assert.throws(() => math.add("two", "five"), /Add numbers only/);
        })
    });

    describe('Advanced operations' , () => {
        it('should calculate power correctly' , () => {
            assert.equal(math.power(2,8), 256);
        });
        it('should throw error for negative square root' , () => {
            assert.throws(() => math.sqrt(-4) , /Cannot calculate square root of negative number/);
        });
        it('should throw error for non-numbered factorial ', () => {
            assert.throws(() => math.factorial(4.5), /Factorial only able for integers/);
        });
    });
});

describe('String Module' , () => {
    describe('String Manipulation' , () => {
        it('should reverse strings correctly' , () => {
            assert.equal(strings.reverse('hello'), 'olleh');
        });
        it('should throw error for empty string in vowels', () => {
            assert.throws(() => strings.countVowels(''), /Cannot count vowels in an empty string/);
        });
        it('should throw error for non-string input to reverse' , () => {
            assert.throws(() => strings.reverse(123), /Input must be a string/);
        });
    });
});


describe('Array Module' , () => {
    describe('Array Calculations' , () => {
        it('should sum array elements correctly' , () => {
            assert.equal(arrays.sum([1,2,3,4,5]) , 15);
            assert.equal(arrays.sum([]), 0);
        });
        it('should throw error if array contains non-number parts', () => {
            assert.throws(() => arrays.sum([13, '24', 323]), /Array must contain only number values/);
        });
        it('should throw error for empty array average' , () => {
            assert.throws(() => arrays.average([]), /Input must be a non-empty array/);
        });
    });
});
