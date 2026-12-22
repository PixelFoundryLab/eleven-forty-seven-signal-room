// Eleven Forty-Seven — the room, its locks, and the clue chain in one place.
// The storm tide floods the Saltmarsh Signal Room at midnight. Three locks
// hold the iron door: a brass padlock, a powered keypad, and three symbol
// dials. Every answer is hidden in plain sight somewhere in the room.

export const ROOM_W = 1280;
export const ROOM_H = 720;
export const FLOOD_SECONDS = 12 * 60; // 11:48 -> 12:00, one real second each

export const KEYPAD_CODE = '1147';            // the stopped clock + the radio bulletin
export const DIAL_ANSWER = ['wave', 'moon', 'gull']; // the keeper's star chart, read top-down
export const DIAL_SYMBOLS = ['wave', 'moon', 'gull', 'star', 'anchor', 'lamp'];
export const BOOK_ORDER = ['gull', 'tide', 'ember', 'night']; // chart colours, in order

export const BOOKS = [
  { id: 'ember', title: 'EMBER', colour: '#a03d2a' },
  { id: 'night', title: 'NIGHT', colour: '#26355e' },
  { id: 'gull', title: 'GULL', colour: '#d8d2c0' },
  { id: 'tide', title: 'TIDE', colour: '#1f6f6b' },
  { id: 'salt', title: 'SALT', colour: '#7a5c2e' },
];

export const ITEMS = {
  matches: { name: 'MATCHES', blurb: 'A dry box of storm matches from the keeper\'s coat.' },
  screwdriver: { name: 'SCREWDRIVER', blurb: 'Flat-head, brass handle. It was glinting under the desk.' },
  fuse: { name: 'CERAMIC FUSE', blurb: 'A spare fuse, hidden behind the wall vent.' },
  brassKey: { name: 'BRASS KEY', blurb: 'Heavy, warm from the bookcase compartment.' },
  keeperNote: { name: 'KEEPER\'S NOTE', blurb: '“The dials remember the chart. Read it top-down, like the tide.”' },
};

// Hotspots on the single-frame room. x/y/w/h in room coordinates; the first
// matching rect wins, so small things are listed before the furniture behind.
export const HOTSPOTS = [
  { id: 'clock', label: 'Stopped clock', x: 596, y: 96, w: 92, h: 92 },
  { id: 'chart', label: 'Star chart', x: 716, y: 110, w: 150, h: 190 },
  { id: 'vent', label: 'Wall vent', x: 196, y: 150, w: 96, h: 76 },
  { id: 'fusebox', label: 'Fuse box', x: 902, y: 150, w: 84, h: 118 },
  { id: 'coat', label: 'Keeper\'s coat', x: 66, y: 196, w: 104, h: 230 },
  { id: 'books', label: 'Bookcase', x: 316, y: 170, w: 196, h: 300 },
  { id: 'window', label: 'Storm window', x: 548, y: 196, w: 188, h: 196 },
  { id: 'radio', label: 'Signal radio', x: 896, y: 300, w: 150, h: 104 },
  { id: 'lamp', label: 'Oil lamp', x: 196, y: 356, w: 74, h: 96 },
  { id: 'desk', label: 'Keeper\'s desk', x: 150, y: 440, w: 330, h: 140 },
  { id: 'telescope', label: 'Telescope', x: 736, y: 392, w: 150, h: 168 },
  { id: 'padlock', label: 'Brass padlock', x: 1106, y: 330, w: 66, h: 84 },
  { id: 'keypad', label: 'Door keypad', x: 1102, y: 428, w: 76, h: 104 },
  { id: 'dials', label: 'Symbol dials', x: 1086, y: 138, w: 108, h: 150 },
  { id: 'door', label: 'Iron door', x: 1064, y: 120, w: 160, h: 470 },
  { id: 'rug', label: 'Salt-stained rug', x: 470, y: 596, w: 340, h: 62 },
];

export const OBJECTIVES = [
  { when: (s) => !s.flags.matches, text: 'Objective: the power is dead and the tide is rising. Search the room for light.' },
  { when: (s) => !s.flags.lampLit, text: 'Objective: light the oil lamp. Something in this room is hiding in the dark.' },
  { when: (s) => !s.flags.screwdriver, text: 'Objective: lamplight catches metal under the desk. Take a closer look.' },
  { when: (s) => !s.flags.fuse, text: 'Objective: four screws hold the wall vent. You have just the tool.' },
  { when: (s) => !s.flags.power, text: 'Objective: the fuse box by the radio is missing its fuse.' },
  { when: (s) => !s.flags.chartRead, text: 'Objective: power is back. Now read the room — the star chart first.' },
  { when: (s) => !s.flags.brassKey, text: 'Objective: the chart names four books in order. Pull them from the bookcase.' },
  { when: (s) => !s.locks.padlock, text: 'Objective: a brass key for a brass padlock. The door is waiting.' },
  { when: (s) => !s.locks.keypad, text: 'Objective: the keypad wants four digits the room keeps repeating.' },
  { when: (s) => !s.locks.dials, text: 'Objective: three symbol dials. The chart reads top-down, like the tide.' },
  { when: () => true, text: 'Objective: all three locks are open. Push the iron door and run for the causeway!' },
];
