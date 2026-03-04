#!/usr/bin/env node
import { Command } from 'commander';
import { addCommand } from './commands/addCommand.js';
import { listCommand } from './commands/listCommand.js';
import { doneCommand } from './commands/doneCommand.js';
import { deleteCommand } from './commands/deleteCommand.js';
import { clearCommand } from './commands/clearCommand.js';
import { quoteCommand } from './commands/quoteCommand.js';
import { jokeCommand } from './commands/jokeCommand.js';
import { weatherCommand } from './commands/weatherCommand.js';
import { timerCommand } from './commands/timerCommand.js';
import { githubCommand } from './commands/githubCommand.js';
import { factCommand } from './commands/factCommand.js';

const program = new Command();

program
    .name('study')
    .description('Study Assistant CLI - Your terminal-based study companion')
    .version('1.0.0');

program
    .command('add <task>')
    .description('Add a new study task')
    .action(addCommand);

program
    .command('list')
    .description('List all tasks')
    .action(listCommand);

program
    .command('done <taskId>')
    .description('Mark a task as completed')
    .action(doneCommand);

program
    .command('delete <taskId>')
    .description('Delete a task')
    .action(deleteCommand);

program
    .command('clear')
    .description('Clear all tasks')
    .action(clearCommand);

program
    .command('quote')
    .description('Get a random motivational quote')
    .action(quoteCommand);

program
    .command('motivation')
    .description('Alias for quote')
    .action(quoteCommand);

program
    .command('joke')
    .description('Get a random joke')
    .action(jokeCommand);

program
    .command('weather <city>')
    .description('Get current weather for a city')
    .action(weatherCommand);

program
    .command('timer <minutes>')
    .description('Start a study timer (minutes)')
    .action(timerCommand);

program
    .command('github <username>')
    .description('Get GitHub stats for a user')
    .action(githubCommand);

program
    .command('fact')
    .description('Get a random useless fact')
    .action(factCommand);

program.parse(process.argv);
