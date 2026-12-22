// The clue chain. Each hotspot answers according to what the player holds
// and what the room has already given up. Returns { message, open?, sfx? }
// where open names a close-up panel for closeups.js to show.

import { giveItem, hasItem, addClue, locksOpen } from './state.js';

export function examine(state, spotId) {
  const f = state.flags;
  const sel = state.selected;
  state.selected = null;

  switch (spotId) {
    case 'coat':
      if (!f.matches) {
        f.matches = true; giveItem(state, 'matches');
        return say('In the coat pocket: a dry box of storm matches. The keeper planned for dark nights.', 'pickup');
      }
      return say('The keeper\'s oilskin coat, stiff with salt. Pockets empty now.');

    case 'lamp':
      if (f.lampLit) return say('The lamp burns steady. Its light reaches corners the storm took.');
      if (sel === 'matches' || hasItem(state, 'matches')) {
        f.lampLit = true;
        return say('A match flares, the wick catches — warm light spills across the desk and under it. Something metal glints below.', 'match');
      }
      return say('An oil lamp, full and trimmed — but you have nothing to light it with.');

    case 'desk':
      if (f.lampLit && !f.screwdriver) {
        f.screwdriver = true; giveItem(state, 'screwdriver');
        return say('Under the desk, in the lamplight: a flat-head screwdriver with a brass handle. Taken.', 'pickup');
      }
      if (!f.lampLit) return say('The keeper\'s desk. Too dark underneath to see anything. The tide log is damp and illegible.');
      return say('The tide log\'s last entry: “Storm tide 12:00. Locked the door myself — padlock, keypad, dials. Habit.”');

    case 'vent':
      if (f.ventOpen && !f.fuse) {
        f.fuse = true; giveItem(state, 'fuse');
        return say('Taped inside the vent: a spare ceramic fuse. The keeper hid his spares well.', 'pickup');
      }
      if (f.ventOpen) return say('The open vent breathes cold sea air. Nothing else inside.');
      if (sel === 'screwdriver' || hasItem(state, 'screwdriver')) {
        f.ventOpen = true;
        return say('Four screws out, one by one. The vent cover swings open — and there, taped inside, is a spare fuse.', 'screw');
      }
      return say('A wall vent held by four flat-head screws. Fingernails will not do it.');

    case 'fusebox':
      if (f.power) return say('The fuse box hums. Power is back — radio, keypad, and the little green eye.');
      if (sel === 'fuse' || hasItem(state, 'fuse')) {
        f.power = true;
        return say('The ceramic fuse seats with a click. Somewhere a relay wakes: the radio crackles, the keypad glows green.', 'power');
      }
      return say('Three fuse slots. Two filled, one empty — that is why the room is dead.');

    case 'radio':
      if (!f.power) return say('The signal radio is silent. No power, no bulletin.');
      if (!f.radioHeard) {
        f.radioHeard = true;
        addClue(state, 'Radio bulletin: “Storm tide peaks at eleven forty-seven. Causeway floods at midnight.”');
        return { message: 'The radio wakes mid-bulletin: “…storm tide peaks at ELEVEN FORTY-SEVEN. Causeway floods at midnight. All keepers to high ground…”', sfx: 'beep', open: 'radio' };
      }
      return { message: 'The bulletin loops: “…eleven forty-seven… causeway floods at midnight…”', open: 'radio' };

    case 'clock':
      if (!f.clockSeen) {
        f.clockSeen = true;
        addClue(state, 'The wall clock stopped at 11:47 — the same time the radio named.');
        return say('The wall clock stopped at 11:47, hands frozen. It has been telling you the time all along.');
      }
      return say('11:47. Stopped, but not silent.');

    case 'chart':
      if (!f.lampLit) return say('A framed star chart, too dim to read in the storm gloom. You need light.');
      if (!f.chartRead) {
        f.chartRead = true;
        addClue(state, 'Star chart, top-down: WAVE · MOON · GULL — and four book colours: gull-white, tide-teal, ember-red, night-blue.');
        return { message: 'By lamplight the chart resolves: three symbols top-down, and a margin note naming four books by colour.', open: 'chart' };
      }
      return { message: 'The keeper\'s star chart. The margin note is in his careful hand.', open: 'chart' };

    case 'books':
      if (!f.chartRead) return say('Rows of salt-swollen books: EMBER, NIGHT, GULL, TIDE, SALT… One of them matters more than the rest, but which, and in what order?');
      if (f.booksSolved && !f.brassKey) return takeBrassKey(state);
      if (f.booksSolved) return say('The compartment behind the books stands open and empty.');
      return { message: 'Four books the chart named, by colour: gull-white, tide-teal, ember-red, night-blue. Pull them in order.', open: 'books' };

    case 'telescope':
      return say('Through the telescope: white water over the causeway stones, and the tide still climbing. Midnight is not negotiable.');

    case 'window':
      return say('Rain hammers the glass. Beyond it, the marsh is already a sea, and the signal room an island.');

    case 'rug':
      return say('Under the rug: floorboards, a tide stain shaped like a gull, and nothing else. The keeper was not that kind of keeper.');

    case 'padlock':
      if (state.locks.padlock) return say('The brass padlock hangs open. One lock down.');
      if (sel === 'brassKey' || hasItem(state, 'brassKey')) {
        state.locks.padlock = true;
        return say(lockMessage(state, 'The brass key turns with a deep, satisfying clunk. PADLOCK OPEN.'), 'unlock');
      }
      return say('A heavy brass padlock on a chain. It wants a heavy brass key.');

    case 'keypad':
      if (state.locks.keypad) return say('The keypad glows green: OPEN. Two locks down, or one to go.');
      if (!f.power) return say('The keypad is dead glass. It needs power before it needs a code.');
      return { message: 'The keypad wakes, four empty digits. The room has been repeating a time at you…', open: 'keypad' };

    case 'dials':
      if (state.locks.dials) return say('Wave, moon, gull. The dials sit solved and smug.');
      return { message: 'Three brass dials, six symbols each. Guesswork is 216 combinations; the chart is faster.', open: 'dials' };

    case 'door': {
      const open = locksOpen(state);
      if (open === 3) {
        state.mode = 'escaped';
        return say('The wheel spins, the bolts draw back, and the iron door swings onto wet stone and first grey light. You run.', 'door');
      }
      const shut = ['padlock', 'keypad', 'dials'].filter((k) => !state.locks[k]);
      return say(`The iron door does not move. Still holding: ${shut.join(', ')}. (${open}/3 locks open)`);
    }

    default:
      return say('Nothing there but salt and shadow.');
  }
}

function takeBrassKey(state) {
  state.flags.brassKey = true;
  giveItem(state, 'brassKey');
  giveItem(state, 'keeperNote');
  state.flags.noteRead = true;
  addClue(state, 'Keeper\'s note: “The dials remember the chart. Read it top-down, like the tide.”');
  return say('In the compartment: a heavy BRASS KEY, and the keeper\'s note — “The dials remember the chart. Read it top-down, like the tide.”', 'pickup');
}

export function solveBooks(state) {
  state.flags.booksSolved = true;
  return takeBrassKey(state);
}

export function solveKeypad(state) {
  state.locks.keypad = true;
  return say(lockMessage(state, '1-1-4-7. The keypad chimes green. KEYPAD OPEN.'), 'unlock');
}

export function solveDials(state) {
  state.locks.dials = true;
  return say(lockMessage(state, 'Wave… moon… gull. Deep inside the door, bolts slide home in reverse. DIALS OPEN.'), 'unlock');
}

function lockMessage(state, base) {
  return locksOpen(state) === 3
    ? `${base} That was the last one — the wheel is free. PUSH THE DOOR!`
    : `${base} (${locksOpen(state)}/3 locks open)`;
}

function say(message, sfx = 'click') {
  return { message, sfx };
}
