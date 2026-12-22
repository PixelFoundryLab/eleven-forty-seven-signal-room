# Eleven Forty-Seven — The Saltmarsh Signal Room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/PixelFoundryLab/eleven-forty-seven-signal-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/PixelFoundryLab/eleven-forty-seven-signal-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

A complete, original escape room game built for the [make.fun "Make the best escape room game" bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600). A storm tide floods the Saltmarsh Signal Room at midnight. The keeper locked the iron door out of habit — brass padlock, powered keypad, three symbol dials — and you have twelve minutes, one room in a single frame, and everything he left behind.

## The room

- **One room, everything visible** — storm window with animated waves and rain, stopped clock, star chart, bookcase, keeper's desk and oil lamp, signal radio, telescope, fuse box, salt-stained coat, and the iron door with all three locks. All art drawn in code on canvas; no image or audio files, no network.
- **A clue chain that answers itself** — coat pocket matches light the lamp; lamplight finds the screwdriver under the desk; the screwdriver opens the vent hiding a spare fuse; the fuse wakes the radio and keypad; the radio bulletin and the stopped clock agree on 11:47; the star chart names four books by colour, and behind them wait the brass key and the keeper's note; the dials remember the chart, read top-down: wave, moon, gull.
- **Three locks, three kinds of thinking** — a key you earn, a code hidden in plain sight twice over, and symbol dials that reward reading over guessing (216 combinations otherwise).
- **Inventory and combination** — found objects sit in a labelled bar; click an item, then click where it belongs. Hotspots name themselves on hover, objectives track the chain, and a clue journal (C) collects every discovery.
- **Pressure with mercy** — a 12:00 flood countdown, water creeping under the door, escalating hints on request (H) that point at the next link without giving the answer, and a graded escape (S–D) scored on time left, hints and clicks.
- **Sound with weight** — synthesized storm wash, match strike, screw turns, lock clunks, dial ratchets, radio beeps and a dawn chord. WebAudio only.

## Controls

- Mouse: click the room to search and use; click an inventory item to arm it.
- H: hint. C: clue journal. Esc: close a close-up panel.

## Run it

Static files, no build step: serve `game/` with any static server, or

```
node serve.ts        # http://localhost:8080
```

Hand-in (writes `/output`, or `MAKEFUN_OUTPUT_DIR`):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/styles.css` — HUD, lock chips, inventory bar, close-up panels, screens.
- `game/src/config.js` — the room's hotspots, lock answers, book order, objective chain.
- `game/src/state.js` — run state, inventory, clues, clock, escape grading.
- `game/src/roomArt.js` — the whole room drawn in code: window, clock, chart, door and its three locks.
- `game/src/puzzles.js` — the clue chain: what every hotspot answers, and when.
- `game/src/closeups.js` — keypad, symbol dials, pull-the-books, chart, radio, journal.
- `game/src/inventory.js`, `game/src/hints.js` — item icons and next-link hints.
- `game/src/screens.js`, `game/src/audio.js` — title/escape/flood cards and synthesized sound.
- `game/src/main.js` — picking, HUD, countdown loop, screenshot presets.
- `main.ts`, `vendor/makefun-game.ts` — the make.fun hand-in.
