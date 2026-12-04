#!/usr/bin/env node
import { addTask, loadTasks, saveTasks } from './tasks.js';

const FILE = process.env.TASKFLOW_FILE ?? 'tasks.json';
const [cmd, ...args] = process.argv.slice(2);

const tasks = loadTasks(FILE);

switch (cmd) {
  case 'add': {
    const text = args.join(' ').trim();
    if (!text) {
      console.error('Uso: taskflow add <texto>');
      process.exit(1);
    }
    saveTasks(FILE, addTask(tasks, text));
    break;
  }
  case 'list':
    for (const t of tasks) console.log(`[${t.done ? 'x' : ' '}] ${t.id}. ${t.text}`);
    break;
  default:
    console.log('Comandos: add <texto> | list');
}
