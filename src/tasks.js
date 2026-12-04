import { existsSync, readFileSync, writeFileSync } from 'node:fs';

export function loadTasks(file) {
  if (!existsSync(file)) return [];
  return JSON.parse(readFileSync(file, 'utf8'));
}

export function saveTasks(file, tasks) {
  writeFileSync(file, JSON.stringify(tasks, null, 2));
}

export function addTask(tasks, text) {
  const task = { id: nextId(tasks), text, done: false };
  return [...tasks, task];
}

function nextId(tasks) {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}
