// Title, escape and flood cards, shown over the living room behind them.

import { escapeGrade, formatClock, locksOpen } from './state.js';

export function showTitle(el, onStart) {
  el.innerHTML = `
    <h1>ELEVEN<br>FORTY-SEVEN</h1>
    <h2>The Saltmarsh Signal Room</h2>
    <p>The storm took the power, the keeper locked the iron door out of habit,
       and the tide floods the causeway at <b>midnight</b>. You have twelve minutes,
       one room, and everything the keeper left behind.</p>
    <p class="rules">THREE LOCKS — PADLOCK · KEYPAD · SYMBOL DIALS<br>
       CLICK THE ROOM TO SEARCH · CLICK AN ITEM, THEN WHERE IT BELONGS<br>
       EVERY ANSWER IS HIDDEN IN PLAIN SIGHT</p>
    <button class="big-btn" id="start-btn" type="button">BEGIN — 11:48 PM</button>`;
  el.parentElement.classList.remove('hidden');
  el.querySelector('#start-btn').addEventListener('click', onStart);
}

export function showEscaped(el, state, onRestart) {
  const { score, grade } = escapeGrade(state);
  el.innerHTML = `
    <h1>YOU ARE OUT</h1>
    <h2>Wet stone, first grey light, and the causeway still above water.</h2>
    <div class="grade">${grade}</div>
    <div class="stat-row">
      <div><b>${formatClock(state.secondsLeft)}</b><span>TO SPARE</span></div>
      <div><b>${score}</b><span>SCORE</span></div>
      <div><b>${state.hintsUsed}</b><span>HINTS</span></div>
      <div><b>3/3</b><span>LOCKS</span></div>
    </div>
    <p>Padlock, keypad, wave-moon-gull — the keeper's room gave up its
       secrets in the order he hid them.</p>
    <button class="big-btn" id="again-btn" type="button">LOCK YOURSELF IN AGAIN</button>`;
  el.parentElement.classList.remove('hidden');
  el.querySelector('#again-btn').addEventListener('click', onRestart);
}

export function showFlooded(el, state, onRestart) {
  el.innerHTML = `
    <h1>MIDNIGHT</h1>
    <h2>The tide comes under the door first. Then it stops asking.</h2>
    <div class="stat-row">
      <div><b>${locksOpen(state)}/3</b><span>LOCKS OPEN</span></div>
      <div><b>${state.clues.length}</b><span>CLUES FOUND</span></div>
      <div><b>${state.hintsUsed}</b><span>HINTS</span></div>
    </div>
    <p>The signal room keeps its secrets for another tide. The chain was:
       coat, lamp, desk, vent, fuse — then read the room.</p>
    <button class="big-btn" id="again-btn" type="button">TRY THE NEXT TIDE</button>`;
  el.parentElement.classList.remove('hidden');
  el.querySelector('#again-btn').addEventListener('click', onRestart);
}

export function hideScreen(el) {
  el.parentElement.classList.add('hidden');
  el.innerHTML = '';
}
