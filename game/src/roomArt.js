// The Saltmarsh Signal Room, drawn in code: one room in a single frame.
// Storm window, stopped clock, star chart, bookcase, desk with oil lamp,
// telescope, radio, fuse box, coat — and the iron door with its three locks.

import { ROOM_W, ROOM_H } from './config.js';

function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function circle(ctx, x, y, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function label(ctx, text, x, y, size = 17, colour = '#e8dcc0') {
  ctx.fillStyle = colour; ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.fillText(text, x, y);
}

export function drawRoom(ctx, state, t) {
  drawWallsAndFloor(ctx);
  drawWindow(ctx, t);
  drawClock(ctx, state);
  drawStarChart(ctx, state);
  drawVent(ctx, state);
  drawFuseBox(ctx, state);
  drawCoat(ctx, state);
  drawBookcase(ctx, state);
  drawDeskAndLamp(ctx, state, t);
  drawRadio(ctx, state, t);
  drawTelescope(ctx);
  drawRug(ctx);
  drawIronDoor(ctx, state, t);
  drawAtmosphere(ctx, state, t);
}

function drawWallsAndFloor(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#2c4249'); wall.addColorStop(0.7, '#22363e'); wall.addColorStop(1, '#1a2c33');
  rect(ctx, 0, 0, ROOM_W, 566, wall);
  // Salt-stained wainscot and stone courses.
  rect(ctx, 0, 470, ROOM_W, 96, '#17262c');
  for (let x = 0; x < ROOM_W; x += 128) line(ctx, x, 470, x, 566, 'rgba(0,0,0,.35)', 2);
  line(ctx, 0, 470, ROOM_W, 470, '#3d5a63', 4);
  for (let y = 120; y < 470; y += 88) line(ctx, 0, y, ROOM_W, y, 'rgba(255,255,255,.045)', 2);
  // Floorboards running to the viewer, wet sheen near the door.
  const floor = ctx.createLinearGradient(0, 566, 0, ROOM_H);
  floor.addColorStop(0, '#4a3826'); floor.addColorStop(1, '#2c2015');
  rect(ctx, 0, 566, ROOM_W, ROOM_H - 566, floor);
  for (let i = 0; i <= 10; i++) line(ctx, i * 140 - 60, ROOM_H, 300 + i * 74, 566, 'rgba(0,0,0,.4)', 3);
  const sheen = ctx.createLinearGradient(900, 566, 1280, 720);
  sheen.addColorStop(0, 'rgba(120,180,200,0)'); sheen.addColorStop(1, 'rgba(120,180,200,.20)');
  rect(ctx, 900, 566, 380, 154, sheen);
}

function drawWindow(ctx, t) {
  const x = 548, y = 196, w = 188, h = 196;
  rect(ctx, x - 12, y - 12, w + 24, h + 24, '#31474f');
  const sea = ctx.createLinearGradient(0, y, 0, y + h);
  sea.addColorStop(0, '#0d2233'); sea.addColorStop(0.55, '#14344a'); sea.addColorStop(1, '#1d4a5e');
  rect(ctx, x, y, w, h, sea);
  circle(ctx, x + 146, y + 40, 19, '#e9e4cf'); // moon behind cloud
  ctx.fillStyle = 'rgba(13,34,51,.75)';
  ctx.beginPath(); ctx.ellipse(x + 130, y + 44, 52, 15, 0, 0, Math.PI * 2); ctx.fill();
  // Storm waves, animated.
  for (let row = 0; row < 4; row++) {
    ctx.strokeStyle = `rgba(190,225,235,${0.55 - row * 0.1})`; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let px = 0; px <= w; px += 8) {
      const py = y + 96 + row * 26 + Math.sin(px / 26 + t * 2.2 + row * 1.7) * 6;
      px === 0 ? ctx.moveTo(x + px, py) : ctx.lineTo(x + px, py);
    }
    ctx.stroke();
  }
  // Rain streaks on the glass.
  ctx.strokeStyle = 'rgba(200,230,240,.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const rx = x + ((i * 67 + Math.floor(t * 130)) % w);
    const ry = y + ((i * 41 + Math.floor(t * 210)) % h);
    line(ctx, rx, ry, rx - 5, ry + 16, 'rgba(200,230,240,.35)', 2);
  }
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#31474f', 8);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#31474f', 8);
  label(ctx, 'STORM TIDE RISING', x + w / 2, y + h + 34, 15, '#9fc4cf');
}

function drawClock(ctx, state) {
  const cx = 642, cy = 142;
  circle(ctx, cx, cy, 50, '#5b4326'); circle(ctx, cx, cy, 43, '#efe6cf');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, cx + Math.sin(a) * 35, cy - Math.cos(a) * 35, cx + Math.sin(a) * 40, cy - Math.cos(a) * 40, '#4a3826', i % 3 === 0 ? 4 : 2);
  }
  // Stopped at 11:47 — the clue hidden in plain sight.
  const hourA = ((11 + 47 / 60) / 12) * Math.PI * 2;
  const minA = (47 / 60) * Math.PI * 2;
  line(ctx, cx, cy, cx + Math.sin(hourA) * 24, cy - Math.cos(hourA) * 24, '#2c2015', 6);
  line(ctx, cx, cy, cx + Math.sin(minA) * 36, cy - Math.cos(minA) * 36, '#2c2015', 4);
  circle(ctx, cx, cy, 5, '#8a2f23');
  if (state.flags.clockSeen) label(ctx, '11:47', cx, cy + 72, 20, '#ffd98a');
}

function drawStarChart(ctx, state) {
  const x = 716, y = 110, w = 150, h = 190;
  rect(ctx, x, y, w, h, '#e6dcc2'); rect(ctx, x, y, w, 30, '#31474f');
  label(ctx, 'STAR CHART', x + w / 2, y + 21, 16, '#ffd98a');
  const rows = [
    ['wave', '#1f6f6b', 'TIDE'], ['moon', '#26355e', 'NIGHT'], ['gull', '#8a7a4a', 'GULL'],
  ];
  rows.forEach(([sym, colour, word], i) => {
    const ry = y + 62 + i * 44;
    drawSymbol(ctx, sym, x + 34, ry, 17, colour);
    ctx.fillStyle = '#3a2f1c'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(state.flags.chartRead ? word : '· · ·', x + 62, ry + 6);
  });
  label(ctx, 'read top-down', x + w / 2, y + h - 12, 14, '#6b5a38');
}

export function drawSymbol(ctx, symbol, cx, cy, r, colour) {
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = Math.max(3, r / 5); ctx.lineCap = 'round';
  if (symbol === 'wave') {
    ctx.beginPath();
    for (let px = -r; px <= r; px += 4) {
      const py = cy + Math.sin((px / r) * Math.PI * 1.6) * r * 0.42;
      px === -r ? ctx.moveTo(cx + px, py) : ctx.lineTo(cx + px, py);
    }
    ctx.stroke();
    ctx.beginPath();
    for (let px = -r; px <= r; px += 4) {
      const py = cy + r * 0.55 + Math.sin((px / r) * Math.PI * 1.6 + 1) * r * 0.3;
      px === -r ? ctx.moveTo(cx + px, py) : ctx.lineTo(cx + px, py);
    }
    ctx.stroke();
  } else if (symbol === 'moon') {
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.85, Math.PI * 0.35, Math.PI * 1.65); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + r * 0.42, cy, r * 0.68, Math.PI * 1.55, Math.PI * 0.45, true); ctx.stroke();
  } else if (symbol === 'gull') {
    ctx.beginPath(); ctx.arc(cx - r * 0.55, cy + r * 0.2, r * 0.62, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + r * 0.55, cy + r * 0.2, r * 0.62, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
    circle(ctx, cx, cy + r * 0.28, r * 0.16, colour);
  } else if (symbol === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? r : r * 0.45;
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else if (symbol === 'anchor') {
    line(ctx, cx, cy - r * 0.85, cx, cy + r * 0.8, colour, r / 4);
    line(ctx, cx - r * 0.55, cy - r * 0.4, cx + r * 0.55, cy - r * 0.4, colour, r / 4);
    ctx.beginPath(); ctx.arc(cx, cy + r * 0.1, r * 0.72, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    circle(ctx, cx, cy - r * 0.95, r * 0.2, colour);
  } else { // lamp
    rect(ctx, cx - r * 0.45, cy - r * 0.5, r * 0.9, r * 1.1, colour);
    line(ctx, cx, cy - r * 0.95, cx, cy - r * 0.5, colour, r / 4);
    circle(ctx, cx, cy + r * 0.05, r * 0.24, '#fff3d6');
  }
}

function drawVent(ctx, state) {
  const x = 196, y = 150, w = 96, h = 76;
  rect(ctx, x, y, w, h, state.flags.ventOpen ? '#0c171c' : '#3d545e');
  ctx.strokeStyle = '#16242a'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  if (!state.flags.ventOpen) {
    for (let i = 0; i < 5; i++) line(ctx, x + 12, y + 14 + i * 13, x + w - 12, y + 14 + i * 13, '#16242a', 5);
    [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]]
      .forEach(([sx, sy]) => { circle(ctx, sx, sy, 5, '#c8b280'); line(ctx, sx - 4, sy, sx + 4, sy, '#5b4326', 2); });
  } else if (!state.flags.fuse) {
    rect(ctx, x + 34, y + 26, 28, 22, '#e8e0cc'); rect(ctx, x + 28, y + 32, 6, 10, '#b98a3e'); rect(ctx, x + 62, y + 32, 6, 10, '#b98a3e');
  }
}

function drawFuseBox(ctx, state) {
  const x = 902, y = 150, w = 84, h = 118;
  rect(ctx, x, y, w, h, '#31474f'); ctx.strokeStyle = '#101e24'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  label(ctx, 'FUSES', x + w / 2, y + 24, 15, '#ffd98a');
  for (let i = 0; i < 3; i++) {
    const fy = y + 40 + i * 26;
    const filled = i < 2 || state.flags.power;
    rect(ctx, x + 18, fy, 48, 16, filled ? '#e8e0cc' : '#101e24');
    if (filled) { rect(ctx, x + 12, fy + 4, 6, 8, '#b98a3e'); rect(ctx, x + 66, fy + 4, 6, 8, '#b98a3e'); }
  }
  circle(ctx, x + w / 2, y + h - 12, 6, state.flags.power ? '#7dff9a' : '#5a3a30');
}

function drawCoat(ctx, state) {
  const x = 66, y = 196;
  line(ctx, x + 52, y - 18, x + 52, y + 6, '#8a6d3b', 5);
  ctx.fillStyle = '#6e3b2a';
  ctx.beginPath();
  ctx.moveTo(x + 52, y); ctx.lineTo(x + 92, y + 34); ctx.lineTo(x + 84, y + 218);
  ctx.lineTo(x + 20, y + 218); ctx.lineTo(x + 12, y + 34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.beginPath(); ctx.moveTo(x + 52, y + 8); ctx.lineTo(x + 62, y + 218); ctx.lineTo(x + 42, y + 218); ctx.closePath(); ctx.fill();
  rect(ctx, x + 22, y + 128, 26, 30, '#5a2f21'); rect(ctx, x + 58, y + 128, 26, 30, '#5a2f21');
  if (!state.flags.matches) rect(ctx, x + 64, y + 118, 16, 12, '#d9a441'); // matchbox peeking out
  [70, 104, 138].forEach((dy) => circle(ctx, x + 52, y + dy, 4, '#d9c08a'));
}

function drawBookcase(ctx, state) {
  const x = 316, y = 170, w = 196, h = 300;
  rect(ctx, x, y, w, h, '#3a2a1a'); rect(ctx, x + 10, y + 10, w - 20, h - 20, '#241a10');
  const shelfColours = ['#a03d2a', '#26355e', '#d8d2c0', '#1f6f6b', '#7a5c2e', '#5e2a4a', '#2a5e3a'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 24 + shelf * 94;
    for (let i = 0; i < 7; i++) {
      const bw = 20 + ((i * 7 + shelf * 3) % 8);
      const bx = x + 18 + i * 24;
      if (shelf === 1 && i === 3 && state.flags.booksSolved) continue; // compartment gap
      rect(ctx, bx, sy + (i % 3) * 3, bw, 74 - (i % 3) * 3, shelfColours[(i + shelf * 2) % shelfColours.length]);
      rect(ctx, bx + 3, sy + 10, bw - 6, 3, 'rgba(255,217,138,.7)');
    }
    rect(ctx, x + 10, sy + 78, w - 20, 8, '#4a3826');
  }
  if (state.flags.booksSolved && !state.flags.brassKey) {
    circle(ctx, x + 104, y + 150, 13, 'rgba(255,217,138,.35)');
    label(ctx, 'KEY', x + 104, y + 156, 13, '#ffd98a');
  }
  label(ctx, 'KEEPER\'S BOOKS', x + w / 2, y + h + 24, 15, '#c8b280');
}

function drawDeskAndLamp(ctx, state, t) {
  const x = 150, y = 452;
  rect(ctx, x, y, 330, 18, '#5b4326'); rect(ctx, x + 14, y + 18, 22, 108, '#42301c'); rect(ctx, x + 294, y + 18, 22, 108, '#42301c');
  rect(ctx, x + 190, y + 26, 118, 52, '#4a3826'); circle(ctx, x + 249, y + 52, 6, '#d9c08a');
  // Logbook and tide table on the desk.
  rect(ctx, x + 150, y - 14, 96, 14, '#e6dcc2'); rect(ctx, x + 196, y - 14, 3, 14, '#b8a888');
  label(ctx, 'TIDE LOG', x + 198, y - 20, 13, '#cfe0e4');
  // Oil lamp.
  const lx = 232, ly = 452;
  rect(ctx, lx - 24, ly - 12, 48, 12, '#8a6d3b');
  ctx.fillStyle = 'rgba(200,225,235,.28)';
  ctx.beginPath(); ctx.moveTo(lx - 15, ly - 12); ctx.lineTo(lx - 9, ly - 66); ctx.lineTo(lx + 9, ly - 66); ctx.lineTo(lx + 15, ly - 12); ctx.closePath(); ctx.fill();
  if (state.flags.lampLit) {
    const flicker = Math.sin(t * 11) * 2 + Math.sin(t * 23) * 1.4;
    ctx.fillStyle = '#ffb84d';
    ctx.beginPath(); ctx.ellipse(lx, ly - 40 + flicker * 0.4, 8, 17 + flicker, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff0c0';
    ctx.beginPath(); ctx.ellipse(lx, ly - 34, 4, 9, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    line(ctx, lx, ly - 14, lx, ly - 30, '#2c2015', 4);
  }
  // Screwdriver glint under the desk once the lamp is lit.
  if (state.flags.lampLit && !state.flags.screwdriver) {
    const gx = 392, gy = 556;
    line(ctx, gx - 26, gy, gx + 16, gy - 6, '#c8ccd0', 6);
    line(ctx, gx + 16, gy - 6, gx + 38, gy - 10, '#a03d2a', 11);
    const tw = 0.5 + 0.5 * Math.sin(t * 5);
    ctx.strokeStyle = `rgba(255,230,160,${0.4 + tw * 0.6})`; ctx.lineWidth = 3;
    line(ctx, gx - 30, gy - 16, gx - 30, gy - 4, ctx.strokeStyle, 3);
    line(ctx, gx - 36, gy - 10, gx - 24, gy - 10, ctx.strokeStyle, 3);
  }
}

function drawRadio(ctx, state, t) {
  const x = 896, y = 322, w = 150, h = 82;
  rect(ctx, x - 10, y + h, w + 20, 12, '#42301c');
  rect(ctx, x, y, w, h, '#4a3826'); rect(ctx, x + 10, y + 12, 74, 44, '#2c2015');
  for (let i = 0; i < 5; i++) line(ctx, x + 16, y + 20 + i * 8, x + 78, y + 20 + i * 8, '#8a6d3b', 3);
  circle(ctx, x + 112, y + 34, 17, '#d9c08a'); circle(ctx, x + 112, y + 34, 11, '#5b4326');
  line(ctx, x + 132, y + 6, x + 168, y - 64, '#c8ccd0', 3); circle(ctx, x + 168, y - 64, 4, '#ffd98a');
  if (state.flags.power) {
    rect(ctx, x + 10, y + 62, 74, 10, '#7dff9a');
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.strokeStyle = `rgba(125,255,154,${0.35 + pulse * 0.5})`; ctx.lineWidth = 3;
    [16, 28, 40].forEach((r) => { ctx.beginPath(); ctx.arc(x + 168, y - 64, r, Math.PI * 0.9, Math.PI * 1.7); ctx.stroke(); });
  }
  label(ctx, 'SIGNAL RADIO', x + w / 2, y + h + 30, 15, '#c8b280');
}

function drawTelescope(ctx) {
  const x = 800, y = 420;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.62);
  rect(ctx, -78, -13, 156, 26, '#8a6d3b'); rect(ctx, 52, -17, 34, 34, '#b98a3e'); rect(ctx, -96, -8, 22, 16, '#5b4326');
  ctx.restore();
  line(ctx, x, y + 8, x - 44, y + 140, '#42301c', 8);
  line(ctx, x, y + 8, x + 48, y + 140, '#42301c', 8);
  line(ctx, x, y + 8, x + 2, y + 140, '#42301c', 8);
  circle(ctx, x, y + 8, 10, '#b98a3e');
}

function drawRug(ctx) {
  ctx.fillStyle = '#5e2a33';
  ctx.beginPath(); ctx.ellipse(640, 626, 200, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c8a25e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(640, 626, 172, 26, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(640, 626, 120, 17, 0, 0, Math.PI * 2); ctx.stroke();
}

function drawIronDoor(ctx, state, t) {
  const x = 1064, y = 120, w = 160, h = 470;
  rect(ctx, x - 14, y - 14, w + 28, h + 14, '#101e24');
  const iron = ctx.createLinearGradient(x, y, x + w, y);
  iron.addColorStop(0, '#3d4c52'); iron.addColorStop(0.5, '#54666e'); iron.addColorStop(1, '#33424a');
  rect(ctx, x, y, w, h, state.mode === 'escaped' ? '#0e2c3a' : iron);
  if (state.mode === 'escaped') {
    const dawn = ctx.createLinearGradient(0, y, 0, y + h);
    dawn.addColorStop(0, '#f7c873'); dawn.addColorStop(0.6, '#e88a5c'); dawn.addColorStop(1, '#7a4a63');
    rect(ctx, x + 8, y + 8, w - 16, h - 8, dawn);
    circle(ctx, x + w / 2, y + 300, 34, '#fff0c0');
    ctx.fillStyle = '#2c3e4a';
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + 60, y + 380); ctx.lineTo(x + 110, y + 430); ctx.lineTo(x + w, y + 396); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    label(ctx, 'THE CAUSEWAY', x + w / 2, y + 60, 17, '#fff3d6');
    return;
  }
  // Rivets and cross braces.
  for (let ry = y + 26; ry < y + h; ry += 62) { circle(ctx, x + 16, ry, 5, '#22323a'); circle(ctx, x + w - 16, ry, 5, '#22323a'); }
  line(ctx, x + 10, y + 300, x + w - 10, y + 300, 'rgba(0,0,0,.35)', 6);
  label(ctx, 'IRON DOOR', x + w / 2, y + 34, 17, '#d8e4e8');

  // Symbol dials (lock 3) — three brass wheels near the top.
  drawMiniDial(ctx, 1114, 196, 'wave', state.locks.dials);
  drawMiniDial(ctx, 1174, 196, 'moon', state.locks.dials);
  drawMiniDial(ctx, 1144, 252, 'gull', state.locks.dials);

  // Chain + brass padlock (lock 1).
  ctx.strokeStyle = '#8a9296'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x + 6, 352); ctx.quadraticCurveTo(x + w / 2, 396, x + w - 6, 352); ctx.stroke();
  if (!state.locks.padlock) {
    ctx.strokeStyle = '#c8ccd0'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(1139, 356, 17, Math.PI, 0); ctx.stroke();
    rect(ctx, 1112, 354, 54, 48, '#c9973f'); rect(ctx, 1112, 354, 54, 10, '#e3b45e');
    circle(ctx, 1139, 374, 7, '#4a3410'); rect(ctx, 1136, 374, 6, 14, '#4a3410');
  } else {
    label(ctx, 'PADLOCK OPEN', x + w / 2, 392, 15, '#a9e8b4');
  }

  // Keypad (lock 2).
  rect(ctx, 1102, 428, 76, 104, '#22323a');
  rect(ctx, 1112, 438, 56, 24, state.flags.power ? '#0a2c16' : '#10181c');
  label(ctx, state.locks.keypad ? 'OPEN' : state.flags.power ? '· · · ·' : 'DEAD', 1140, 456, 15, state.flags.power ? '#7dff9a' : '#5a6a70');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
    circle(ctx, 1122 + c * 18, 478 + r * 18, 6, '#54666e');

  // Wheel handle, turns once every lock is open.
  const open = state.locks.padlock && state.locks.keypad && state.locks.dials;
  const spin = open ? t * 1.6 : 0;
  ctx.strokeStyle = open ? '#ffd98a' : '#8a9296'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(1144, 560, 26, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const a = spin + (i * Math.PI * 2) / 3;
    line(ctx, 1144, 560, 1144 + Math.cos(a) * 26, 560 + Math.sin(a) * 26, ctx.strokeStyle, 6);
  }
  if (open) label(ctx, 'PUSH THE DOOR!', 1144, 312, 19, '#ffd98a');
}

function drawMiniDial(ctx, cx, cy, symbol, solved) {
  circle(ctx, cx, cy, 27, '#22323a');
  ctx.strokeStyle = solved ? '#7dff9a' : '#b98a3e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, 27, 0, Math.PI * 2); ctx.stroke();
  drawSymbol(ctx, symbol, cx, cy, 15, solved ? '#a9e8b4' : '#e3b45e');
}

function drawAtmosphere(ctx, state, t) {
  // Darkness until the lamp is lit; warm pool of light afterwards.
  if (!state.flags.lampLit) {
    const dark = ctx.createRadialGradient(640, 360, 180, 640, 380, 780);
    dark.addColorStop(0, 'rgba(4,10,16,.18)'); dark.addColorStop(1, 'rgba(2,6,10,.62)');
    rect(ctx, 0, 0, ROOM_W, ROOM_H, dark);
  } else {
    const glow = ctx.createRadialGradient(232, 412, 30, 232, 412, 430);
    glow.addColorStop(0, 'rgba(255,190,90,.34)'); glow.addColorStop(1, 'rgba(255,190,90,0)');
    rect(ctx, 0, 0, ROOM_W, ROOM_H, glow);
    const edge = ctx.createRadialGradient(640, 360, 420, 640, 380, 860);
    edge.addColorStop(0, 'rgba(2,6,10,0)'); edge.addColorStop(1, 'rgba(2,6,10,.42)');
    rect(ctx, 0, 0, ROOM_W, ROOM_H, edge);
  }
  // Water creeping under the door as midnight nears.
  const urgency = 1 - state.secondsLeft / (12 * 60);
  if (state.mode === 'playing' && urgency > 0.55) {
    ctx.fillStyle = `rgba(70,150,180,${0.25 + urgency * 0.4})`;
    ctx.beginPath();
    ctx.moveTo(980, 720);
    for (let px = 980; px <= 1280; px += 20) ctx.lineTo(px, 706 - urgency * 26 + Math.sin(px / 30 + t * 3) * 4);
    ctx.lineTo(1280, 720); ctx.closePath(); ctx.fill();
  }
}

export function drawHoverRing(ctx, spot, t) {
  ctx.strokeStyle = `rgba(255,217,138,${0.65 + 0.35 * Math.sin(t * 6)})`;
  ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
  ctx.strokeRect(spot.x + 3, spot.y + 3, spot.w - 6, spot.h - 6);
  ctx.setLineDash([]);
}
