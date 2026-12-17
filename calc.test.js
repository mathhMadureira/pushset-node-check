import test from 'node:test';
import assert from 'node:assert';
import { add } from './calc.js';

test('adds small numbers', () => { assert.equal(add(2, 3), 5); });
test('adds zero', () => { assert.equal(add(0, 0), 0); });
