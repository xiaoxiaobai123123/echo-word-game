# ECHO — the word-chain game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xiaoxiaobai123123/echo-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/xiaoxiaobai123123/echo-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) — a make.fun bounty entry.

## The game

**ECHO** is a word-chain game with one twist at its heart: every answer must
start with the **last two letters** of the word before it — and it must belong
to the round's category. If the word is TIGER, your word must start with ER,
like ERMINE. Each round is one category: Animals, Food, Places, Objects or
Actions, from a built-in list of 394 common words.

- **Beat the clock.** Every turn gives you seconds (20 at level 1, faster as
  you level up); a timeout costs a life. Three lives, then the round ends.
- **Chain for points.** Longer words and longer streaks score more. End a word
  on the chain's first two letters for a +25 LOOP bonus.
- **Stuck? Go WILD.** Once per chain, WILD lets your next word start with just
  the last *one* letter — the escape hatch out of a dead end. A hint (−5 pts,
  3 per round) reveals a word that fits; Pass keeps your score and starts a
  fresh seed word.

## Controls

Type a word and press **Enter** to play it. **H** hint · **W** arm WILD ·
**P** pass for a fresh start · **?** show the rules again. Mouse works too:
the Hint, WILD, Pass and How-to-play buttons are all clickable.

## Run it

Serve `game/` with any static HTTP server and open `index.html` in desktop
Chrome — no install, no network, no build step. Or run the hand-in program:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## Files

- `game/index.html` — the page; `game/style.css` — the look
- `game/src/main.js` — boot, clock, screen transitions
- `game/src/game.js` — the pure rules: echo, scoring, lives, WILD, hints
- `game/src/words.js` — the 394-word lists in five categories
- `game/src/config.js` — every tuning number in one place
- `game/src/render.js` — DOM updates; `game/src/input.js` — keyboard + mouse
- `game/src/random.js` — seeded RNG; `game/src/shots.js` — the three
  deterministic screenshot states (`?shot=start|play|end&seed=1`)
- `screenshots/` — 1-start, 2-play, 3-end, real renders of the game
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

## License

MIT — see `LICENSE`.
