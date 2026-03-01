import inquirer from 'inquirer';
import ora from 'ora';
import { success, error, info, divider, ORANGE, DIM, CYAN, WHITE } from '../utils/output.js';

const API_URL = process.env.CLARA_API_URL || 'https://aiclara.xyz';

interface DeployOptions {
  name?: string;
  symbol?: string;
  wallet?: string;
}

function isValidWallet(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

function isValidSymbol(sym: string): boolean {
  return /^[A-Za-z]{2,6}$/.test(sym);
}

export async function deployCommand(options: DeployOptions) {
  console.log('');
  console.log(`  ${ORANGE.bold('DEPLOY TOKEN')} ${DIM('on')} ${CYAN.bold('Base')}`);
  divider();
  console.log('');

  // Collect missing fields interactively
  let { name, symbol, wallet } = options;

  if (!name || !symbol || !wallet) {
    const answers = await inquirer.prompt([
      ...(!name ? [{
        type: 'input' as const,
        name: 'name',
        message: ORANGE('Token name'),
        prefix: DIM('  >'),
        validate: (input: string) => {
          if (input.trim().length < 2) return '  Name must be at least 2 characters';
          if (input.trim().length > 32) return '  Name must be 32 characters or less';
          return true;
        },
      }] : []),
      ...(!symbol ? [{
        type: 'input' as const,
        name: 'symbol',
        message: ORANGE('Token symbol') + DIM(' (2-6 letters)'),
        prefix: DIM('  >'),
        validate: (input: string) => {
          if (!isValidSymbol(input.trim())) return '  Symbol must be 2-6 letters only';
          return true;
        },
        filter: (input: string) => input.trim().toUpperCase(),
      }] : []),
      ...(!wallet ? [{
        type: 'input' as const,
        name: 'wallet',
        message: ORANGE('Fee wallet') + DIM(' (0x...)'),
        prefix: DIM('  >'),
        validate: (input: string) => {
          if (!isValidWallet(input.trim())) return '  Invalid wallet address (0x + 40 hex chars)';
          return true;
        },
      }] : []),
    ]);

    name = name || answers.name;
    symbol = symbol || answers.symbol;
    wallet = wallet || answers.wallet;
  }

  // Ensure symbol is uppercase
  symbol = symbol!.toUpperCase();

  // Validate before sending
  if (!isValidSymbol(symbol)) {
    error('Symbol must be 2-6 letters only.');
    process.exit(1);
  }

  if (!isValidWallet(wallet!)) {
    error('Invalid wallet address.');
    process.exit(1);
  }

  // Confirmation summary
  console.log('');
  info(`  Name:    ${WHITE(name!)}`);
  info(`  Symbol:  ${ORANGE.bold('$' + symbol)}`);
  info(`  Wallet:  ${CYAN(wallet!.slice(0, 6) + '...' + wallet!.slice(-4))}`);
  console.log('');

  // Deploy
  const spinner = ora({
    text: `Deploying ${ORANGE.bold('$' + symbol)} on Base...`,
    prefixText: '  ',
  }).start();

  try {
    const response = await fetch(`${API_URL}/api/cli/deploy`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        symbol,
        wallet,
        tweet: true,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      spinner.fail('Deployment failed');
      error(data.error || 'Unknown error');
      process.exit(1);
    }

    spinner.succeed(`${ORANGE.bold('$' + data.symbol)} deployed on Base!`);
    success(data.symbol, data.address, data.links);
  } catch (err) {
    spinner.fail('Deployment failed');
    const msg = err instanceof Error ? err.message : 'Unknown error';
    if (msg.includes('fetch') || msg.includes('ECONNREFUSED') || msg.includes('ENOTFOUND')) {
      error('Cannot connect to Clara server. Check your internet connection.');
    } else if (msg.includes('is not valid JSON') || msg.includes('Unexpected token')) {
      error('Clara server returned an unexpected response. Try again later.');
    } else {
      error(msg);
    }
    process.exit(1);
  }
}
