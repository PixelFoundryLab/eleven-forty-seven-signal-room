// Eleven Forty-Seven — main loop, hotspot picking, HUD, screenshot presets.

import { HOTSPOTS, ROOM_W, ROOM_H } from './config.js';
import { newRun, currentObjective, formatClock, giveItem } from './state.js';
import { drawRoom, drawHoverRing } from './roomArt.js';
import { examine } from './puzzles.js';
import { nextHint } from './hints.js';
import { renderInventory } from './inventory.js';
import { initCloseups, showCloseup, hideCloseup } from './closeups.js';
import { showTitle, showEscaped, showFlooded, hideScreen } from './screens.js';
import { ensureAudio, sfx } from './audio.js';

const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
const els = {
  clock: document.getElementById('clock'),
  objective: document.getElementById('objective'),
  message: document.getElementById('message'),
  tooltip: document.getElementById('tooltip'),
  inventory: document.getElementById('inventory'),
  screenCard: document.getElementById('screen-card'),
  locks: {
    padlock: document.getElementById('lock-padlock'),
    keypad: document.getElementById('lock-keypad'),
    dials: document.getElementById('lock-dials'),
  },
};

let state = newRun();
let hoverSpot = null;
let lastTick = performance.now();

initCloseups(
  { root: document.getElementById('closeup'), card: document.getElementById('closeup-card'),
    title: document.getElementById('closeup-title'), body: document.getElementById('closeup-body'),
    close: document.getElementById('closeup-close') },
  applyResult,
);

function say(text) {
  state.message = text;
  els.message.textContent = text;
}

function refreshHud() {
  els.clock.textContent = formatClock(state.secondsLeft);
  els.clock.classList.toggle('urgent', state.secondsLeft < 120 && state.mode === 'playing');
  els.objective.textContent = state.mode === 'playing' ? currentObjective(state) : '';
  for (const [key, el] of Object.entries(els.locks)) {
    el.classList.toggle('open', state.locks[key]);
    el.textContent = `${key === 'dials' ? 'SYMBOL DIALS' : key.toUpperCase()} ${state.locks[key] ? '— OPEN' : '— SHUT'}`;
  }
  renderInventory(els.inventory, state, (itemId) => {
    ensureAudio(); sfx.click();
    state.selected = state.selected === itemId ? null : itemId;
    if (state.selected) say(`${itemId === 'keeperNote' ? 'The keeper\'s note' : 'Item'} in hand — now click where it belongs in the room.`);
    refreshHud();
  });
}

function applyResult(result) {
  if (!result) return;
  say(result.message);
  if (result.sfx && sfx[result.sfx]) sfx[result.sfx]();
  if (result.open) showCloseup(result.open, state);
  refreshHud();
  if (state.mode === 'escaped') {
    setTimeout(() => { sfx.dawn(); showEscaped(els.screenCard, state, restart); }, 900);
  }
}

function spotAt(clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * ROOM_W;
  const y = ((clientY - r.top) / r.height) * ROOM_H;
  return { spot: HOTSPOTS.find((s) => x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) || null, x, y };
}

canvas.addEventListener('mousemove', (e) => {
  const { spot, x, y } = spotAt(e.clientX, e.clientY);
  hoverSpot = state.mode === 'playing' ? spot : null;
  if (hoverSpot) {
    const r = canvas.getBoundingClientRect();
    els.tooltip.textContent = hoverSpot.label;
    els.tooltip.style.left = `${(x / ROOM_W) * r.width}px`;
    els.tooltip.style.top = `${(y / ROOM_H) * r.height}px`;
    els.tooltip.style.opacity = '1';
  } else {
    els.tooltip.style.opacity = '0';
  }
});
canvas.addEventListener('mouseleave', () => { hoverSpot = null; els.tooltip.style.opacity = '0'; });

canvas.addEventListener('click', (e) => {
  ensureAudio();
  if (state.mode !== 'playing') return;
  const { spot } = spotAt(e.clientX, e.clientY);
  if (!spot) { sfx.click(); return; }
  state.clicks++;
  applyResult(examine(state, spot.id));
});

document.getElementById('hint-btn').addEventListener('click', () => {
  ensureAudio();
  if (state.mode !== 'playing') return;
  state.hintsUsed++;
  sfx.beep();
  say(nextHint(state));
});
document.getElementById('journal-btn').addEventListener('click', () => {
  ensureAudio(); sfx.click();
  showCloseup('journal', state);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideCloseup();
  if ((e.key === 'h' || e.key === 'H') && state.mode === 'playing') document.getElementById('hint-btn').click();
  if ((e.key === 'c' || e.key === 'C') && state.mode === 'playing') showCloseup('journal', state);
});

function startGame() {
  hideScreen(els.screenCard);
  state.mode = 'playing';
  say('The door is locked three ways and the tide is coming. Search the room — start with what the keeper left behind.');
  refreshHud();
}

function restart() {
  state = newRun();
  hideCloseup();
  showTitle(els.screenCard, () => { ensureAudio(); startGame(); });
  say('Eleven forty-eight. The storm has the marsh, and the door has you.');
  refreshHud();
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.mode === 'playing') {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      state.mode = 'flooded';
      hideCloseup();
      sfx.flood();
      showFlooded(els.screenCard, state, restart);
    }
    els.clock.textContent = formatClock(state.secondsLeft);
    els.clock.classList.toggle('urgent', state.secondsLeft < 120);
  }
  drawRoom(ctx, state, now / 1000);
  if (hoverSpot && state.mode === 'playing') drawHoverRing(ctx, hoverSpot, now / 1000);
  requestAnimationFrame(frame);
}

// Screenshot presets: staged real states of the same game (?shot=cover etc).
function stageShot(kind) {
  state = newRun();
  state.mode = 'playing';
  const f = state.flags;
  if (kind === 'title') {
    state.mode = 'title';
    showTitle(els.screenCard, () => {});
    say('Eleven forty-eight. The storm has the marsh, and the door has you.');
  } else if (kind === 'cover') {
    Object.assign(f, { matches: true, lampLit: true, screwdriver: true, fuse: true, power: true, chartRead: true, radioHeard: true, clockSeen: true, ventOpen: true });
    ['matches', 'screwdriver', 'fuse'].forEach((i) => giveItem(state, i));
    state.secondsLeft = 8 * 60 + 24;
    say('Power hums, the lamp burns, and the chart names four books. The padlock, keypad and dials are all still shut.');
  } else if (kind === 'dials') {
    Object.assign(f, { matches: true, lampLit: true, screwdriver: true, fuse: true, power: true, chartRead: true, radioHeard: true, clockSeen: true, booksSolved: true, brassKey: true, ventOpen: true });
    ['matches', 'screwdriver', 'fuse', 'brassKey', 'keeperNote'].forEach((i) => giveItem(state, i));
    state.locks.padlock = true; state.locks.keypad = true;
    state.secondsLeft = 4 * 60 + 47;
    say('Padlock and keypad open. Three brass dials remain: wave, moon, gull — read top-down, like the tide.');
    showCloseup('dials', state);
  } else if (kind === 'escaped') {
    Object.assign(f, { matches: true, lampLit: true, power: true, chartRead: true, brassKey: true });
    ['matches', 'screwdriver', 'fuse', 'brassKey', 'keeperNote'].forEach((i) => giveItem(state, i));
    state.locks = { padlock: true, keypad: true, dials: true };
    state.mode = 'escaped';
    state.secondsLeft = 5 * 60 + 12;
    state.hintsUsed = 1; state.clicks = 34;
    say('The iron door swings onto wet stone and first grey light.');
    showEscaped(els.screenCard, state, () => {});
  }
  refreshHud();
  window.__shotReady = true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  stageShot(shot);
} else {
  showTitle(els.screenCard, () => { ensureAudio(); startGame(); });
  say('Eleven forty-eight. The storm has the marsh, and the door has you.');
  refreshHud();
}
requestAnimationFrame(frame);
