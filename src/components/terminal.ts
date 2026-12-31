import peaks from './peaks.txt?raw';
import { spinArch } from './arch';

const sections = new Map([
  ['/home', '#home'], ['/projects', '#projects'], ['/experience', '#experience'], ['/about', '#about'],
  ['/works/opacity', '/works/opacity'],
  ['/works', '/works'], ['/roles', '/roles'], ['/me', '/me'],
]);
// Keep unlisted routes separate from the public directory listing.
const pages = new Map([
  ...sections,
  ['/opacity', '/works/opacity'], ['/projects/opacity', '/works/opacity'],
  ['/szg', '/works/szg'], ['/works/szg', '/works/szg'],
  ['/1118', '/works/1118'], ['/works/1118', '/works/1118'],
  ['/resume', '/resume'], ['/library', '/library'], ['/wave', '/wave'],
]);
const help = [
  'dir, ls      list files and pages',
  'pwd          show current directory',
  'cd PATH      enter dir (or go to page)',
  'open FILE    view ASCII art',
  'clear        clear the screen',
  'help         looks like you made it',
].join('\n');

function resolvePath(cwd: string, path: string) {
  const parts: string[] = [];
  for (const part of (path.startsWith('/') ? path : cwd + '/' + path).split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return '/' + parts.join('/');
}

export function startTerminal(terminal: HTMLElement) {
  const screen = terminal.querySelector<HTMLElement>('.screen')!;
  const log = screen.querySelector<HTMLElement>('[role="log"]')!;
  const form = screen.querySelector('form')!;
  const input = form.querySelector('input')!;
  const prompt = form.querySelector<HTMLElement>('.prompt')!;
  const portrait = log.querySelector('pre')!;
  const art = new Map<string, { text: string; label: string; animate?: typeof spinArch }>([
    ['/art/portrait.txt', { text: portrait.textContent, label: portrait.getAttribute('aria-label')! }],
    ['/art/peaks.txt', { text: peaks.trimEnd(), label: 'Mountain peaks under a crescent moon' }],
    ['/art/arch.gif', { text: '', label: 'Rotating Arch Linux logo', animate: spinArch }],
  ]);
  const directories = new Map([
    ['/', [...sections.keys()].map(path => path.slice(1)).join('  ') + '  art/'],
    ['/art', 'portrait.txt  peaks.txt  arch.gif'],
  ]);
  let cwd = '/';
  const history: string[] = [];
  let index = 0;
  let draft = '';
  let stopAnimation: (() => void) | undefined;

  function print(text: string) {
    const line = document.createElement('div');
    line.style.whiteSpace = 'pre-wrap';
    line.textContent = text;
    log.append(line);
  }

  function run(command: string) {
    const [verb, arg, ...extra] = command.split(/\s+/);
    const path = resolvePath(cwd, arg || '.');
    // Page names work from any folder. Files remain relative to the prompt.
    const page = pages.get(path) ?? (arg && pages.get(resolvePath('/', arg)));
    const file = art.get(path === '/art/portait.txt' ? '/art/portrait.txt' : path);
    if (extra.length) return print('Expected one path. Try help.');
    switch (verb) {
      case '/help': case 'help': return print(help);
      case 'clear': return log.replaceChildren();
      case 'pwd': return print(cwd);
      case 'dir': case 'ls':
        return print(directories.get(path) ?? (page ? 'Visit with cd ' + arg : 'No such directory: ' + path));
      case 'cd': case 'open': case 'xdg-open': case 'cat': {
        if (verb === 'cd' && (!arg || arg === '~' || directories.has(path))) {
          cwd = !arg || arg === '~' ? '/' : path;
          prompt.textContent = '[zayne@zaynedoc ' + cwd + ']$';
          return;
        }
        if (!arg) return print('Try open /art/portrait.txt');
        if (file) {
          if (verb === 'cd') return print('View with open ' + arg);
          const output = portrait.cloneNode(false) as HTMLPreElement;
          output.textContent = file.text;
          output.setAttribute('aria-label', file.label);
          log.append(output);
          if (file.animate) {
            output.classList.add('arch');
            output.setAttribute('aria-live', 'off');
            stopAnimation = file.animate(output);
          }
          return;
        }
        if (verb === 'cat') return print('No such file: ' + path);
        if (path === '/art') return print(directories.get(path)!);
        const url = path === '/' ? '#home' : page;
        if (!url) return print('Unknown path: ' + path + '. Try dir.');
        input.blur();
        if (url.startsWith('#')) {
          const target = document.getElementById(url.slice(1));
          target?.setAttribute('tabindex', '-1');
          target?.focus({ preventScroll: true });
          location.hash = url;
          target?.scrollIntoView();
        } else location.assign(url);
        return;
      }
      default: print(verb + ': command not found. Try help.');
    }
  }

  function submit(command: string) {
    if (!command) return;
    stopAnimation?.();
    stopAnimation = undefined;
    input.removeAttribute('aria-describedby');
    history.push(command);
    if (history.length > 100) history.shift();
    index = history.length;
    draft = input.value = '';
    const echo = document.createElement('div');
    echo.append(prompt.cloneNode(true), ' ' + command);
    log.append(echo);
    run(command);
    // Discard fully clipped output, including the focusable help link.
    const top = log.getBoundingClientRect().top;
    for (const line of Array.from(log.children)) {
      if (line.getBoundingClientRect().bottom > top) break;
      line.remove();
    }
  }
  form.hidden = false;
  const hint = log.querySelector<HTMLElement>('#hint')!;
  hint.hidden = false;
  screen.addEventListener('click', event => {
    if (event.target instanceof Element && !event.target.closest('form') && !window.getSelection()?.toString()) {
      input.focus({ preventScroll: true });
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    submit(input.value.trim());
  });
  hint.querySelector('button')!.addEventListener('click', () => {
    input.focus();
    submit('help');
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      stopAnimation?.();
      stopAnimation = undefined;
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    if (index === history.length) draft = input.value;
    index = Math.max(0, Math.min(history.length, index + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[index] ?? draft;
  });
}
