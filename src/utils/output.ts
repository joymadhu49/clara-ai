import chalk from 'chalk';

// Brand colors
const ORANGE = chalk.hex('#E8853D');
const PURPLE = chalk.hex('#A78BFA');
const GOLD = chalk.hex('#F59E0B');
const CYAN = chalk.hex('#22D3EE');
const GREEN = chalk.hex('#4ADE80');
const DIM = chalk.hex('#6B7280');
const WHITE = chalk.hex('#F9FAFB');
const RED = chalk.hex('#EF4444');
const PINK = chalk.hex('#F472B6');

// Big blocky ASCII art — pixel-art style
const CLARA_ART = `
${ORANGE.bold('  ██████╗ ██╗      █████╗ ██████╗  █████╗')}
${ORANGE.bold(' ██╔════╝ ██║     ██╔══██╗██╔══██╗██╔══██╗')}
${GOLD.bold(' ██║      ██║     ███████║██████╔╝███████║')}
${GOLD.bold(' ██║      ██║     ██╔══██║██╔══██╗██╔══██║')}
${ORANGE.bold(' ╚██████╗ ███████╗██║  ██║██║  ██║██║  ██║')}
${ORANGE.bold('  ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝')}`;

const PAW = ORANGE('🐾');

export function banner() {
  console.log(CLARA_ART);
  console.log('');
  console.log(`          ${PAW} ${DIM('Token Launcher on')} ${CYAN.bold('Base')} ${PAW}`);
  console.log(`          ${DIM('Powered by')} ${PURPLE.bold('Bankr')} ${DIM('|')} ${DIM('v0.1.0')}`);
  console.log('');
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log('');
}

export function welcomeMessage() {
  console.log(`  ${WHITE('Welcome to')} ${ORANGE.bold('Clara CLI')} ${DIM('— deploy tokens from your terminal.')}`);
  console.log(`  ${DIM('Type')} ${CYAN('/help')} ${DIM('for commands or select an option below.')}`);
  console.log('');
}

export function helpScreen() {
  console.log('');
  console.log(`  ${ORANGE.bold('COMMANDS')}`);
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log('');
  console.log(`  ${CYAN('/deploy')}              ${DIM('Deploy a new token on Base')}`);
  console.log(`  ${CYAN('/deploy')} ${DIM('--name')} ${WHITE('"Moon"')} ${DIM('--symbol')} ${WHITE('MOON')} ${DIM('--wallet')} ${WHITE('0x...')}`);
  console.log(`                       ${DIM('Deploy with flags (skip prompts)')}`);
  console.log('');
  console.log(`  ${CYAN('/history')}             ${DIM('View recent token launches')}`);
  console.log(`  ${CYAN('/help')}                ${DIM('Show this help screen')}`);
  console.log(`  ${CYAN('/exit')}                ${DIM('Exit Clara CLI')}`);
  console.log('');
  console.log(`  ${ORANGE.bold('ONE-LINERS')}`);
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log('');
  console.log(`  ${DIM('$')} ${GREEN('npx clara-ai deploy')}                    ${DIM('Interactive deploy')}`);
  console.log(`  ${DIM('$')} ${GREEN('npx clara-ai deploy -n "Cat" -s CAT -w 0x...')}`);
  console.log(`  ${DIM('$')} ${GREEN('npx clara-ai history')}                   ${DIM('Recent launches')}`);
  console.log('');
  console.log(`  ${ORANGE.bold('INSTALL')}`);
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log('');
  console.log(`  ${DIM('$')} ${GREEN('npx clara-ai')}                           ${DIM('Run without install')}`);
  console.log(`  ${DIM('$')} ${GREEN('npm i -g clara-ai')}                      ${DIM('Install globally')}`);
  console.log(`  ${DIM('$')} ${GREEN('clara')}                                  ${DIM('After global install')}`);
  console.log('');
  console.log(`  ${DIM('Website:')} ${CYAN('https://aiclara.xyz')}`);
  console.log(`  ${DIM('Twitter:')} ${CYAN('@ClaraWithClaws')}`);
  console.log(`  ${DIM('GitHub:')}  ${CYAN('https://github.com/joymadhu49/clara-ai')}`);
  console.log('');
}

export function success(symbol: string, address: string, links: { bankr: string; basescan: string }) {
  console.log('');
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log('');
  console.log(`  ${GREEN.bold('TOKEN DEPLOYED SUCCESSFULLY')}`);
  console.log('');
  console.log(`  ${ORANGE.bold(`  \$${symbol}`)} ${DIM('is live on')} ${CYAN.bold('Base')} ${GREEN('✓')}`);
  console.log('');
  console.log(`  ${DIM('  Contract')}   ${WHITE(address)}`);
  console.log(`  ${DIM('  Bankr')}      ${CYAN(links.bankr)}`);
  console.log(`  ${DIM('  Basescan')}   ${CYAN(links.basescan)}`);
  console.log('');
  console.log(DIM('  ─────────────────────────────────────────'));
  console.log(`  ${DIM('Powered by')} ${PURPLE.bold('Bankr')} ${PURPLE('●')} ${DIM('|')} ${DIM('Tweet:')} ${CYAN('@ClaraWithClaws')}`);
  console.log('');
}

export function error(message: string) {
  console.log('');
  console.log(`  ${RED.bold('ERROR')} ${DIM('─')} ${RED(message)}`);
  console.log('');
}

export function info(message: string) {
  console.log(`  ${DIM(message)}`);
}

export function divider() {
  console.log(DIM('  ─────────────────────────────────────────'));
}

export function tip(message: string) {
  console.log(`  ${GOLD('TIP')} ${DIM('─')} ${DIM(message)}`);
}

export { ORANGE, PURPLE, GOLD, CYAN, GREEN, DIM, WHITE, RED, PINK };
