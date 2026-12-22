// Run state: inventory, puzzle flags, the three locks, clues and the clock.

import { FLOOD_SECONDS, OBJECTIVES } from './config.js';

export function newRun() {
  return {
    mode: 'title', // title | playing | escaped | flooded
    secondsLeft: FLOOD_SECONDS,
    inventory: [], // item ids, in the order found
    selected: null, // inventory item armed for use
    flags: {
      matches: false, lampLit: false, screwdriver: false, fuse: false,
      power: false, chartRead: false, radioHeard: false, clockSeen: false,
      booksSolved: false, brassKey: false, ventOpen: false, noteRead: false,
    },
    locks: { padlock: false, keypad: false, dials: false },
    clues: [],
    hintsUsed: 0,
    clicks: 0,
    message: '',
  };
}

export function giveItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function addClue(state, clue) {
  if (!state.clues.includes(clue)) state.clues.push(clue);
}

export function locksOpen(state) {
  return Object.values(state.locks).filter(Boolean).length;
}

export function currentObjective(state) {
  const found = OBJECTIVES.find((o) => o.when(state));
  return found ? found.text : '';
}

export function formatClock(secondsLeft) {
  const s = Math.max(0, Math.ceil(secondsLeft));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

// Score rewards a fast, hint-free escape; the grade is shown on the end card.
export function escapeGrade(state) {
  const minutesLeft = state.secondsLeft / 60;
  const score = Math.round(400 + minutesLeft * 60 - state.hintsUsed * 45 - Math.max(0, state.clicks - 40) * 2);
  const grade = score >= 950 ? 'S' : score >= 800 ? 'A' : score >= 650 ? 'B' : score >= 500 ? 'C' : 'D';
  return { score: Math.max(100, score), grade };
}
