// ECHO: the pure game logic, no DOM here so Node can test it directly.
// The chain rule: every answer must start with the last two letters of the
// previous word, and must belong to the round's category. A round is one
// category; a chain is the run of answers inside it.

import { CLOCK, HINTS, LEVEL_EVERY, LIVES, LOOP_BONUS, SCORE } from './config.js';
import { WORDS, candidates } from './words.js';

/** The two letters the next answer must start with. */
export function needBigram(word) {
  return word.slice(-2);
}

/** Seconds on the clock at this level. */
export function clockFor(level) {
  return Math.max(CLOCK.min, CLOCK.start - (level - 1) * CLOCK.perLevel);
}

/** Points for a word of this length, at this streak and level. */
export function pointsFor(word, streak, level) {
  return (SCORE.base + SCORE.perLetter * word.length + SCORE.streakBonus * streak) * level;
}

/** Words that can open a chain: at least one *other* unused word follows
 * them (a word whose only follower is itself does not count). */
export function seedableWords(category, used) {
  return WORDS[category].filter((w) => {
    if (used.has(w)) return false;
    const after = new Set(used);
    after.add(w);
    return candidates(category, needBigram(w), after).length > 0;
  });
}

export function newRound(random) {
  const categories = Object.keys(WORDS);
  const category = categories[Math.floor(random() * categories.length)];
  const openers = seedableWords(category, new Set());
  const seed = openers[Math.floor(random() * openers.length)];
  return {
    category,
    seed,
    chain: [seed],
    used: new Set([seed]),
    score: 0,
    streak: 0,
    bestChain: 1,
    lives: LIVES,
    level: 1,
    hintsLeft: HINTS.perRound,
    wildLeft: 1,
    wildArmed: false,
    over: false,
    lastFeedback: { kind: 'info', text: `Your first word must start with “${needBigram(seed)}”.` },
  };
}

/**
 * Judge one typed answer. Returns { ok, points, feedback } and mutates the
 * round on success (or on a lost life). Never throws for a bad guess.
 */
export function submitAnswer(round, raw) {
  const word = raw.trim().toLowerCase();
  const last = round.chain[round.chain.length - 1];
  const need = round.wildArmed ? last.slice(-1) : needBigram(last);
  const needLen = round.wildArmed ? 1 : 2;
  if (round.over) return { ok: false, points: 0, feedback: { kind: 'info', text: 'Round over — start a new one.' } };
  if (word.length < 3) {
    return { ok: false, points: 0, feedback: { kind: 'bad', text: 'Too short — words need at least 3 letters.' } };
  }
  if (!word.startsWith(need)) {
    round.lives -= 1;
    if (round.lives <= 0) round.over = true;
    return { ok: false, points: 0, feedback: { kind: 'bad', text: `Wrong start — it must begin with “${need.toUpperCase()}”. A life lost.` } };
  }
  if (round.used.has(word)) {
    return { ok: false, points: 0, feedback: { kind: 'bad', text: 'Already used in this chain — find a fresh one.' } };
  }
  if (!WORDS[round.category].includes(word)) {
    return { ok: false, points: 0, feedback: { kind: 'bad', text: `Not in the ${round.category} list — try another ${round.category.toLowerCase()} word.` } };
  }
  // Accepted: score it, extend the chain, maybe level up.
  const wasWild = round.wildArmed;
  round.wildArmed = false;
  let points = pointsFor(word, wasWild ? 0 : round.streak, round.level);
  let loop = false;
  if (!wasWild && needBigram(word) === needBigram(round.chain[0])) {
    points += LOOP_BONUS;
    loop = true;
  }
  round.chain.push(word);
  round.used.add(word);
  round.score += points;
  round.streak = wasWild ? 0 : round.streak + 1;
  round.bestChain = Math.max(round.bestChain, round.chain.length);
  const newLevel = 1 + Math.floor((round.chain.length - 1) / LEVEL_EVERY);
  const leveled = newLevel > round.level;
  round.level = newLevel;
  const text = loop
    ? `LOOP! “${word}” ends where the chain began. +${points}`
    : wasWild
      ? `WILD escape! “${word}” fits on one letter. +${points} — streak reset.`
      : `ECHO! “${word}” fits. +${points}${leveled ? ' — level up, the clock gets faster!' : ''}`;
  return { ok: true, points, feedback: { kind: 'good', text } };
}

/** Arm the once-per-chain WILD: the next answer only needs the last letter. */
export function armWild(round) {
  if (round.wildLeft <= 0) return { kind: 'info', text: 'No WILD left in this chain.' };
  if (round.wildArmed) return { kind: 'info', text: 'WILD is already armed — play a word starting with the last letter.' };
  round.wildLeft -= 1;
  round.wildArmed = true;
  const last = round.chain[round.chain.length - 1];
  return { kind: 'info', text: `WILD armed! Your next word only needs to start with “${last.slice(-1).toUpperCase()}”.` };
}

/** A timed-out turn costs a life and ends the streak. The feedback names
 * words the player could have played, so the loss still teaches. */
export function timeOut(round) {
  const need = needBigram(round.chain[round.chain.length - 1]);
  const options = candidates(round.category, need, round.used).slice(0, 3);
  const tip = options.length > 0
    ? ` You could have played ${options.map((w) => `“${w}”`).join(' or ')}.`
    : '';
  if (round.over) return { kind: 'bad', text: 'Round over.' };
  round.lives -= 1;
  round.streak = 0;
  if (round.lives <= 0) {
    round.over = true;
    return { kind: 'bad', text: `Time’s up — and that was your last life.${tip}` };
  }
  return { kind: 'bad', text: `Time’s up! A life lost, streak reset.${tip}` };
}

/** Pass: keep the score, end the chain, start a fresh seed word that can
 * actually be followed, so the player never opens on a dead end. */
export function passChain(round, random) {
  const openers = seedableWords(round.category, round.used);
  const pool = openers.length > 0 ? openers : WORDS[round.category].filter((w) => !round.used.has(w));
  const seed = pool[Math.floor(random() * pool.length)];
  round.chain = [seed];
  round.used = new Set([seed]);
  round.streak = 0;
  round.wildLeft = 1;
  round.wildArmed = false;
  return { kind: 'info', text: `Fresh start: a new ${round.category.toLowerCase()} word. Your score stays.` };
}

/** Reveal one possible answer, if any exists; costs points and a hint. */
export function hint(round) {
  if (round.hintsLeft <= 0) return { word: null, text: 'No hints left this round.' };
  const need = needBigram(round.chain[round.chain.length - 1]);
  const options = candidates(round.category, need, round.used);
  if (options.length === 0) return { word: null, text: `No ${round.category.toLowerCase()} word starts with “${need.toUpperCase()}” — pass for a fresh start.` };
  round.hintsLeft -= 1;
  round.score = Math.max(0, round.score - HINTS.cost);
  const word = options[Math.floor(Math.random() * options.length)];
  return { word, text: `Hint: “${word}” works (−${HINTS.cost} points). Type it in!` };
}
