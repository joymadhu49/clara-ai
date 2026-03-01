#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import { banner, welcomeMessage, helpScreen, ORANGE, DIM, CYAN, PURPLE, GREEN, WHITE } from './utils/output.js';
import { deployCommand } from './commands/deploy.js';
import { historyCommand } from './commands/history.js';

const VERSION = '0.1.0';

// ─── Interactive menu (default when no subcommand is given) ───

async function interactiveMode() {
  banner();
  welcomeMessage();

  let running = true;

  while (running) {
    const { action } = await inquirer.prompt([
      {
        type: 'select' as const,
        name: 'action',
        message: ORANGE('What would you like to do?'),
        prefix: `  ${ORANGE('🐾')}`,
        choices: [
          {
            name: `${GREEN.bold('Deploy Token')}     ${DIM('Launch a new token on Base')}`,
            value: 'deploy',
          },
          {
            name: `${CYAN.bold('View History')}     ${DIM('See recent token launches')}`,
            value: 'history',
          },
          {
            name: `${WHITE.bold('Help')}             ${DIM('Show commands and usage')}`,
            value: 'help',
          },
          new inquirer.Separator(DIM('  ─────────────────────────────────────')),
          {
            name: `${DIM('Exit')}`,
            value: 'exit',
          },
        ],
      },
    ]);

    switch (action) {
      case 'deploy':
        await deployCommand({});
        console.log('');
        break;

      case 'history':
        await historyCommand();
        break;

      case 'help':
        helpScreen();
        break;

      case 'exit':
        console.log('');
        console.log(`  ${DIM('See you next time.')} ${ORANGE('🐾')}`);
        console.log(`  ${DIM('Follow')} ${CYAN('@ClaraWithClaws')} ${DIM('on X')}`);
        console.log('');
        running = false;
        break;
    }
  }
}

// ─── Commander setup (for direct subcommands: clara deploy, clara history) ───

const program = new Command();

program
  .name('clara')
  .description(`${ORANGE.bold('Clara CLI')} — Deploy tokens on Base from your terminal`)
  .version(VERSION, '-v, --version');

program
  .command('deploy')
  .description('Deploy a new token on Base chain')
  .option('-n, --name <name>', 'Token name')
  .option('-s, --symbol <symbol>', 'Token symbol (2-6 letters)')
  .option('-w, --wallet <address>', 'Fee recipient wallet address (0x...)')
  .action(async (options) => {
    banner();
    await deployCommand({
      name: options.name,
      symbol: options.symbol,
      wallet: options.wallet,
    });
  });

program
  .command('history')
  .description('View recent token launches')
  .action(async () => {
    banner();
    await historyCommand();
  });

program
  .command('help')
  .description('Show detailed help and usage')
  .action(() => {
    banner();
    helpScreen();
  });

// Default: interactive mode (no subcommand)
program.action(async () => {
  await interactiveMode();
});

program.parse();
