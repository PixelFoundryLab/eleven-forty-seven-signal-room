// Close-up panels: the keypad you type on, the dials you turn, the books
// you pull, the chart and bulletin you read, and the clue journal.

import { BOOKS, BOOK_ORDER, DIAL_SYMBOLS, DIAL_ANSWER, KEYPAD_CODE } from './config.js';
import { solveBooks, solveDials, solveKeypad } from './puzzles.js';
import { drawSymbol } from './roomArt.js';
import { sfx } from './audio.js';

let els = null;
let onResult = null; // (result) => void, result from puzzles.js
let keypadEntry = '';
let dialState = [3, 0, 4]; // star, wave, anchor — deliberately unsolved
let bookProgress = [];

export function initCloseups(elements, resultHandler) {
  els = elements;
  onResult = resultHandler;
  els.close.addEventListener('click', hideCloseup);
  els.root.addEventListener('click', (e) => { if (e.target === els.root) hideCloseup(); });
}

export function hideCloseup() {
  els.root.classList.add('hidden');
  els.body.innerHTML = '';
}

export function showCloseup(kind, state) {
  const titles = {
    keypad: 'DOOR KEYPAD', dials: 'SYMBOL DIALS', books: 'THE KEEPER\'S BOOKS',
    chart: 'STAR CHART', radio: 'SIGNAL RADIO', journal: 'CLUES FOUND',
  };
  els.title.textContent = titles[kind] || kind.toUpperCase();
  els.body.innerHTML = '';
  ({ keypad: buildKeypad, dials: buildDials, books: buildBooks,
     chart: buildChart, radio: buildRadio, journal: buildJournal })[kind](state);
  els.root.classList.remove('hidden');
}

function note(text) {
  const p = document.createElement('p');
  p.className = 'clue-note';
  p.textContent = text;
  return p;
}

function buildKeypad(state) {
  keypadEntry = '';
  els.body.appendChild(note('Four digits. The clock stopped on them; the radio said them aloud.'));
  const display = document.createElement('div');
  display.className = 'keypad-display';
  display.textContent = '····';
  els.body.appendChild(display);
  const grid = document.createElement('div');
  grid.className = 'keypad-grid';
  for (const key of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = key;
    btn.addEventListener('click', () => {
      sfx.beep();
      if (key === 'C') keypadEntry = '';
      else if (key === '⌫') keypadEntry = keypadEntry.slice(0, -1);
      else if (keypadEntry.length < 4) keypadEntry += key;
      display.textContent = (keypadEntry + '····').slice(0, 4);
      if (keypadEntry.length === 4) {
        if (keypadEntry === KEYPAD_CODE) {
          hideCloseup();
          onResult(solveKeypad(state));
        } else {
          sfx.wrong();
          display.textContent = 'ERR!';
          keypadEntry = '';
          setTimeout(() => { display.textContent = '····'; }, 700);
        }
      }
    });
    grid.appendChild(btn);
  }
  els.body.appendChild(grid);
}

function buildDials(state) {
  els.body.appendChild(note('“The dials remember the chart. Read it top-down, like the tide.”'));
  const row = document.createElement('div');
  row.className = 'dial-row';
  dialState.forEach((symIdx, dialIdx) => {
    const dial = document.createElement('div');
    dial.className = 'dial';
    const up = document.createElement('button');
    up.type = 'button'; up.textContent = '▲';
    const face = document.createElement('div');
    face.className = 'dial-face';
    const canvas = document.createElement('canvas');
    canvas.width = 132; canvas.height = 132;
    face.appendChild(canvas);
    const name = document.createElement('div');
    name.className = 'dial-name';
    const down = document.createElement('button');
    down.type = 'button'; down.textContent = '▼';
    const paint = () => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, 132, 132);
      drawSymbol(ctx, DIAL_SYMBOLS[dialState[dialIdx]], 66, 66, 40, '#e3b45e');
      name.textContent = DIAL_SYMBOLS[dialState[dialIdx]].toUpperCase();
    };
    const turn = (step) => {
      dialState[dialIdx] = (dialState[dialIdx] + step + DIAL_SYMBOLS.length) % DIAL_SYMBOLS.length;
      sfx.dialTurn(); paint();
      if (dialState.every((v, i) => DIAL_SYMBOLS[v] === DIAL_ANSWER[i])) {
        setTimeout(() => { hideCloseup(); onResult(solveDials(state)); }, 450);
      }
    };
    up.addEventListener('click', () => turn(1));
    down.addEventListener('click', () => turn(-1));
    paint();
    dial.append(up, face, name, down);
    row.appendChild(dial);
  });
  els.body.appendChild(row);
  els.body.appendChild(note('Wave, moon and gull are up there somewhere. So are three decoys.'));
}

function buildBooks(state) {
  bookProgress = [];
  els.body.appendChild(note('The chart\'s margin: “gull-white, tide-teal, ember-red, night-blue.” Pull in order.'));
  const row = document.createElement('div');
  row.className = 'book-row';
  const status = document.createElement('p');
  status.className = 'big-clue';
  status.textContent = '· · · ·';
  for (const book of BOOKS) {
    const spine = document.createElement('button');
    spine.type = 'button';
    spine.className = 'book-spine';
    spine.style.background = `linear-gradient(90deg, ${book.colour}, ${book.colour}cc)`;
    spine.innerHTML = `<span>${book.title}</span>`;
    spine.addEventListener('click', () => {
      sfx.bookPull();
      spine.classList.add('pulled');
      bookProgress.push(book.id);
      status.textContent = bookProgress.map((id) => BOOKS.find((b) => b.id === id).title).join(' · ');
      const correctSoFar = bookProgress.every((id, i) => BOOK_ORDER[i] === id);
      if (!correctSoFar) {
        sfx.wrong();
        status.textContent = 'A hollow thunk. Wrong order — the books slide back.';
        setTimeout(() => {
          bookProgress = [];
          row.querySelectorAll('.pulled').forEach((el) => el.classList.remove('pulled'));
          status.textContent = '· · · ·';
        }, 900);
      } else if (bookProgress.length === BOOK_ORDER.length) {
        setTimeout(() => { hideCloseup(); onResult(solveBooks(state)); }, 550);
      }
    });
    row.appendChild(spine);
  }
  els.body.append(row, status);
}

function buildChart() {
  els.body.appendChild(note('The keeper\'s star chart, ruled in his careful hand:'));
  const chart = document.createElement('div');
  chart.className = 'chart-stars';
  chart.innerHTML = '≋ &nbsp;WAVE — the tide-teal book<br>☾ &nbsp;MOON — the night-blue book<br>⌒⌒ GULL — the gull-white book';
  els.body.appendChild(chart);
  const margin = document.createElement('p');
  margin.className = 'big-clue';
  margin.textContent = 'gull · tide · ember · night';
  els.body.appendChild(margin);
  els.body.appendChild(note('Margin note: “Books in that order. Dials top-down, like the tide.”'));
}

function buildRadio() {
  els.body.appendChild(note('The bulletin loops through static:'));
  const big = document.createElement('p');
  big.className = 'big-clue';
  big.textContent = '“ELEVEN FORTY-SEVEN”';
  els.body.appendChild(big);
  els.body.appendChild(note('“…storm tide peaks at eleven forty-seven. Causeway floods at midnight. All keepers to high ground…”'));
}

function buildJournal(state) {
  if (state.clues.length === 0) {
    els.body.appendChild(note('No clues yet. The room is full of them — start with the coat, the lamp, the clock.'));
    return;
  }
  const list = document.createElement('ul');
  list.className = 'journal-list';
  for (const clue of state.clues) {
    const li = document.createElement('li');
    li.textContent = clue;
    list.appendChild(li);
  }
  els.body.appendChild(list);
}
