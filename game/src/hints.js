// Hints arrive only when asked, and point at the next link in the chain —
// never the whole answer. Each hint costs score, not time.

export function nextHint(state) {
  const f = state.flags;
  if (!f.matches) return 'Hint: the keeper came in from the storm. His coat is still hanging by the wall — check its pockets.';
  if (!f.lampLit) return 'Hint: matches want a lamp. The oil lamp sits on the desk, full and trimmed.';
  if (!f.screwdriver) return 'Hint: lamplight finds what darkness hid. Look under the desk.';
  if (!f.fuse) return 'Hint: a flat-head screwdriver, four flat-head screws, one wall vent.';
  if (!f.power) return 'Hint: the fuse box beside the radio has an empty slot with your fuse\'s name on it.';
  if (!f.radioHeard) return 'Hint: power is back. The signal radio has been waiting to tell you something.';
  if (!f.clockSeen) return 'Hint: the radio named a time. Somewhere in this room, a clock agrees with it.';
  if (!f.chartRead) return 'Hint: by lamplight, the framed star chart can finally be read.';
  if (!f.brassKey) return 'Hint: the chart\'s margin names four books by colour, in order. The bookcase is listening.';
  if (!state.locks.padlock) return 'Hint: brass key, brass padlock. The door is on the right.';
  if (!state.locks.keypad) return 'Hint: four digits. The clock stopped on them; the radio said them aloud.';
  if (!state.locks.dials) return 'Hint: three dials, three symbols, one chart — read top-down, like the tide.';
  return 'Hint: every lock is open. The wheel is turning. Push the door and run!';
}
