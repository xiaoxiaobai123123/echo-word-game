// ECHO boot: owns the round, the clock and the screen transitions.
// ?shot=start|play|end&seed=N renders a fixed screenshot state instead.

import { clockFor, hint, newRound, passChain, submitAnswer, timeOut, armWild } from './game.js';
import { renderEnd, renderPlay, renderStart, saveBest, setFeedback, bestScore } from './render.js';
import { bindInput } from './input.js';
import { mulberry32, query } from './random.js';
import { shotState } from './shots.js';

let round = null;
let secondsLeft = 0;
let timer = null;

function stopClock() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function startClock() {
  stopClock();
  secondsLeft = clockFor(round.level);
  timer = setInterval(() => {
    secondsLeft -= 0.2;
    if (secondsLeft <= 0) {
      stopClock();
      round.lastFeedback = timeOut(round);
      if (round.over) return endRound();
      secondsLeft = clockFor(round.level);
      startClock();
    }
    renderPlay(round, Math.max(0, secondsLeft));
  }, 200);
}

function startRound() {
  round = newRound(Math.random);
  renderPlay(round, clockFor(round.level));
  document.getElementById('answer').focus();
  startClock();
}

function endRound() {
  stopClock();
  saveBest(round.score);
  renderEnd(round);
}

function applyFeedback(result) {
  round.lastFeedback = result.feedback;
  if (round.over) return endRound();
  secondsLeft = clockFor(round.level);
  stopClock();
  startClock();
  renderPlay(round, secondsLeft);
}

bindInput({
  start: () => startRound(),
  showRules: () => renderStart(bestScore()),
  submit: (value) => {
    if (!round || round.over) return;
    applyFeedback(submitAnswer(round, value));
  },
  hint: () => {
    if (!round || round.over) return;
    const result = hint(round);
    round.lastFeedback = { kind: result.word ? 'good' : 'info', text: result.text };
    renderPlay(round, secondsLeft);
  },
  wild: () => {
    if (!round || round.over) return;
    round.lastFeedback = armWild(round);
    renderPlay(round, secondsLeft);
  },
  pass: () => {
    if (!round || round.over) return;
    round.lastFeedback = passChain(round, Math.random);
    secondsLeft = clockFor(round.level);
    stopClock();
    startClock();
    renderPlay(round, secondsLeft);
  },
});

// Screenshot mode: a fixed state, no clock, no input needed.
const shot = query('shot');
if (shot) {
  const seed = Number(query('seed') || 1);
  const state = shotState(shot, mulberry32(seed));
  if (shot === 'start' || !state) {
    renderStart(bestScore());
  } else if (shot === 'play') {
    round = state.round;
    renderPlay(round, state.secondsLeft);
  } else {
    round = state.round;
    renderEnd(round);
  }
} else {
  renderStart(bestScore());
}
