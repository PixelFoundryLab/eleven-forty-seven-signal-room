// Inventory bar: found objects as hand-drawn SVG icons with big labels.
// Click an item to arm it, then click where in the room it belongs.

import { ITEMS } from './config.js';

const ICONS = {
  matches: `<svg viewBox="0 0 48 48"><rect x="8" y="18" width="32" height="18" rx="3" fill="#c9973f" stroke="#5b4326" stroke-width="3"/><rect x="8" y="25" width="32" height="5" fill="#8a2f23"/><line x1="18" y1="18" x2="14" y2="6" stroke="#e8dcc0" stroke-width="4"/><circle cx="13" cy="5" r="4" fill="#e05a3a"/><line x1="30" y1="18" x2="28" y2="7" stroke="#e8dcc0" stroke-width="4"/><circle cx="28" cy="6" r="4" fill="#e05a3a"/></svg>`,
  screwdriver: `<svg viewBox="0 0 48 48"><line x1="6" y1="42" x2="28" y2="20" stroke="#c8ccd0" stroke-width="6" stroke-linecap="round"/><line x1="28" y1="20" x2="42" y2="6" stroke="#a03d2a" stroke-width="11" stroke-linecap="round"/></svg>`,
  fuse: `<svg viewBox="0 0 48 48"><rect x="14" y="16" width="20" height="16" rx="3" fill="#e8e0cc" stroke="#8a7a5a" stroke-width="3"/><rect x="6" y="21" width="8" height="6" fill="#b98a3e"/><rect x="34" y="21" width="8" height="6" fill="#b98a3e"/><line x1="18" y1="24" x2="30" y2="24" stroke="#8a2f23" stroke-width="3"/></svg>`,
  brassKey: `<svg viewBox="0 0 48 48"><circle cx="15" cy="24" r="9" fill="none" stroke="#e3b45e" stroke-width="6"/><line x1="23" y1="24" x2="42" y2="24" stroke="#e3b45e" stroke-width="6" stroke-linecap="round"/><line x1="36" y1="24" x2="36" y2="34" stroke="#e3b45e" stroke-width="6" stroke-linecap="round"/><line x1="43" y1="24" x2="43" y2="31" stroke="#e3b45e" stroke-width="6" stroke-linecap="round"/></svg>`,
  keeperNote: `<svg viewBox="0 0 48 48"><rect x="12" y="6" width="24" height="36" rx="2" fill="#e6dcc2" stroke="#8a7a5a" stroke-width="3"/><line x1="17" y1="16" x2="31" y2="16" stroke="#6b5a38" stroke-width="3"/><line x1="17" y1="23" x2="31" y2="23" stroke="#6b5a38" stroke-width="3"/><line x1="17" y1="30" x2="26" y2="30" stroke="#6b5a38" stroke-width="3"/></svg>`,
};

export function renderInventory(el, state, onSelect) {
  el.innerHTML = '';
  if (state.inventory.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'inv-empty-label';
    empty.textContent = 'INVENTORY — NOTHING FOUND YET';
    el.appendChild(empty);
    return;
  }
  for (const itemId of state.inventory) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'inv-slot filled' + (state.selected === itemId ? ' selected' : '');
    slot.innerHTML = `${ICONS[itemId] || ''}<span>${ITEMS[itemId].name}</span>`;
    slot.title = ITEMS[itemId].blurb;
    slot.addEventListener('click', () => onSelect(itemId));
    el.appendChild(slot);
  }
  for (let i = state.inventory.length; i < 5; i++) {
    const slot = document.createElement('div');
    slot.className = 'inv-slot';
    slot.innerHTML = '<span>· · ·</span>';
    el.appendChild(slot);
  }
}
