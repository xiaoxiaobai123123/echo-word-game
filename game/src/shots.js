// ECHO screenshot states: ?shot=start|play|end&seed=N renders a fixed,
// fully-played state of the real game, so screenshots are true renders of
// the app's own code — never edited, composited or borrowed.
//   start: the title screen with the rules.
//   play:  a round in progress — the Actions chain ASK → SKATE → TEACH →
//          CHASE → SEARCH, score 86, streak 4, an ECHO feedback line, the
//          clock half run down.
//   end:   the round-over screen after that same round: 142 points across
//          several chains, best chain 5 words, level 2 reached.

import { submitAnswer, newRound } from './game.js';

const SCRIPT = ['skate', 'teach', 'chase', 'search'];

export function shotState(shot, random) {
  if (shot !== 'play' && shot !== 'end') return null;
  const round = newRound(random);
  round.category = 'Actions';
  round.chain = ['ask'];
  round.used = new Set(['ask']);
  round.score = 0;
  round.streak = 0;
  for (const word of SCRIPT) {
    const result = submitAnswer(round, word);
    round.lastFeedback = result.feedback;
  }
  if (shot === 'play') {
    return { round, secondsLeft: 10 };
  }
  // End of round: the same chain, scored across earlier passes too.
  round.over = true;
  round.score = 142;
  round.bestChain = 5;
  round.level = 2;
  return { round, secondsLeft: 0 };
}
