// Synthesized sound: storm wash, clicks with weight, lock clunks, the radio
// bulletin beep, and a small dawn chord for the escape. No audio files.

let ctx = null;
let stormGain = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    startStorm();
  } catch { ctx = null; }
}

function startStorm() {
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { // brownish noise: wind and water
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer; src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 420;
  stormGain = ctx.createGain(); stormGain.gain.value = 0.05;
  src.connect(filter).connect(stormGain).connect(ctx.destination);
  src.start();
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.022;
  lfo.connect(lfoGain).connect(stormGain.gain); lfo.start();
}

function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null) {
  if (!ctx) return;
  const osc = ctx.createOscillator(); const g = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + dur);
}

function noiseBurst(dur, freq, gain = 0.1) {
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buffer;
  const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start();
}

export const sfx = {
  click: () => { noiseBurst(0.05, 2400, 0.06); tone(660, 0.05, 'triangle', 0.04); },
  pickup: () => { tone(520, 0.09, 'triangle', 0.1); setTimeout(() => tone(780, 0.12, 'triangle', 0.1), 70); },
  match: () => { noiseBurst(0.22, 3600, 0.12); setTimeout(() => noiseBurst(0.4, 900, 0.05), 120); },
  screw: () => { [0, 130, 260, 390].forEach((d) => setTimeout(() => noiseBurst(0.06, 1800, 0.08), d)); },
  power: () => { tone(90, 0.5, 'sawtooth', 0.05, 180); setTimeout(() => tone(880, 0.14, 'sine', 0.08), 320); },
  beep: () => tone(1046, 0.12, 'sine', 0.09),
  wrong: () => { tone(196, 0.22, 'square', 0.06); setTimeout(() => tone(165, 0.28, 'square', 0.06), 150); },
  unlock: () => { noiseBurst(0.09, 1200, 0.14); setTimeout(() => tone(392, 0.3, 'triangle', 0.12), 90); setTimeout(() => tone(587, 0.4, 'triangle', 0.12), 200); },
  dialTurn: () => { noiseBurst(0.07, 700, 0.12); tone(220, 0.08, 'triangle', 0.06); },
  bookPull: () => noiseBurst(0.18, 500, 0.09),
  door: () => { tone(64, 1.4, 'sawtooth', 0.08, 48); noiseBurst(1.1, 300, 0.1); },
  dawn: () => [392, 494, 587, 784].forEach((f, i) => setTimeout(() => tone(f, 1.1, 'triangle', 0.11), i * 190)),
  flood: () => { tone(147, 1.6, 'sawtooth', 0.09, 73); noiseBurst(1.6, 240, 0.14); },
};
