// PINWISE_CANARY_FX10_de4edeefebbc6b6f
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-10'));
