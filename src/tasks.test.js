import assert from 'node:assert/strict';
import test from 'node:test';
import { addTask } from './tasks.js';

test('addTask asigna id incremental y no muta la lista', () => {
  const original = [];
  const tasks = addTask(addTask(original, 'a'), 'b');
  assert.equal(original.length, 0);
  assert.equal(tasks.length, 2);
  assert.deepEqual(tasks.map((t) => t.id), [1, 2]);
  assert.equal(tasks[0].done, false);
});
