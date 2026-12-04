// ECHO rendering: one DOM update per state change, nothing else.
// Every screen is in index.html; this module only shows one and fills it.

import { BEST_KEY } from './config.js';
import { clockFor, needBigram } from './game.js';

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const s of ['start', 'play', 'end']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
}

export function renderStart(best) {
  showScreen('start');
  $('best-line').textContent = best > 0 ? `Your best round so far: ${best} points.` : 'No rounds played yet — your best score will live here.';
}

export function renderPlay(round, secondsLeft) {
  showScreen('play');
  $('hud-score').textContent = round.score;
  $('hud-streak').textContent = round.streak;
  $('hud-level').textContent = round.level;
  $('hud-lives').textContent = '♥'.repeat(round.lives) + '♡'.repeat(3 - round.lives);
  $('hud-best').textContent = bestScore();
  $('category-name').textContent = round.category;
  const chainEl = $('chain');
  chainEl.innerHTML = '';
  round.chain.forEach((word, i) => {
    const chip = document.createElement('span');
    chip.className = 'word' + (i === 0 ? ' seed' : '');
    chip.textContent = word;
    chainEl.appendChild(chip);
  });
  $('need-bigram').textContent = round.wildArmed
    ? needBigram(round.chain[round.chain.length - 1]).slice(-1).toUpperCase() + ' (WILD)'
    : needBigram(round.chain[round.chain.length - 1]).toUpperCase();
  document.getElementById('btn-wild').textContent = round.wildArmed ? 'WILD armed!' : `WILD ×${round.wildLeft}`;
  const total = clockFor(round.level);
  const bar = $('timer-bar');
  bar.style.width = `${Math.max(0, (secondsLeft / total) * 100)}%`;
  bar.style.background = secondsLeft <= 5 ? '#f87171' : '#4ade80';
  setFeedback(round.lastFeedback);
}

export function setFeedback(feedback) {
  const el = $('feedback');
  el.textContent = feedback.text;
  el.className = `feedback ${feedback.kind}`;
  $('status').textContent = feedback.text;
}

export function renderEnd(round) {
  showScreen('end');
  $('end-score').textContent = `${round.score} points`;
  $('end-summary').textContent =
    `Best chain: ${round.bestChain} words · ${round.chain.length} words in the final chain · Level ${round.level} reached.`;
  $('end-chain').textContent = round.chain.join(' → ');
  const best = Math.max(bestScore(), round.score);
  $('end-best').textContent = `Best round ever: ${best} points.`;
}

export function bestScore() {
  return Number(localStorage.getItem(BEST_KEY) || 0);
}

export function saveBest(score) {
  if (score > bestScore()) localStorage.setItem(BEST_KEY, String(score));
}
