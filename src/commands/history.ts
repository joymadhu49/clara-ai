import ora from 'ora';
import { error, divider, ORANGE, DIM, CYAN, WHITE, GOLD } from '../utils/output.js';

const API_URL = process.env.CLARA_API_URL || 'https://aiclara.xyz';

export async function historyCommand() {
  console.log('');
  console.log(`  ${ORANGE.bold('RECENT LAUNCHES')}`);
  divider();
  console.log('');

  const spinner = ora({
    text: 'Fetching launches...',
    prefixText: '  ',
  }).start();

  try {
    const response = await fetch(`${API_URL}/api/cli/history`);
    const data = await response.json();

    if (!response.ok || !data.deploys) {
      spinner.fail('Failed to fetch history');
      error(data.error || 'Unknown error');
      process.exit(1);
    }

    spinner.stop();

    if (data.deploys.length === 0) {
      console.log(`  ${DIM('No tokens launched yet. Be the first!')}`);
      console.log('');
      console.log(`  ${DIM('Run')} ${CYAN('/deploy')} ${DIM('to launch a token.')}`);
      console.log('');
      return;
    }

    // Table header
    console.log(
      DIM('  # ') +
      ORANGE('Symbol'.padEnd(10)) +
      WHITE('Name'.padEnd(22)) +
      CYAN('Contract'.padEnd(16)) +
      DIM('Date')
    );
    divider();

    for (let i = 0; i < data.deploys.length; i++) {
      const d = data.deploys[i];
      const shortAddr = d.token_address
        ? `${d.token_address.slice(0, 6)}...${d.token_address.slice(-4)}`
        : 'N/A';
      const date = d.created_at
        ? new Date(d.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : 'N/A';

      const num = String(i + 1).padStart(2, ' ');
      console.log(
        DIM(`  ${num} `) +
        GOLD((`$${d.token_symbol}`).padEnd(10)) +
        WHITE((d.token_name || '').slice(0, 20).padEnd(22)) +
        CYAN(shortAddr.padEnd(16)) +
        DIM(date)
      );
    }

    console.log('');
  } catch (err) {
    spinner.fail('Failed to fetch history');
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
