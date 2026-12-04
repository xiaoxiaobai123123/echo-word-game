// ECHO input: keyboard typing in the answer box, plus the buttons.
// Enter submits, H hints, P passes, ? re-opens the rules (start screen).

export function bindInput(handlers) {
  const form = document.getElementById('answer-form');
  const input = document.getElementById('answer');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    handlers.submit(input.value);
    input.value = '';
    input.focus();
  });
  document.getElementById('btn-hint').addEventListener('click', () => handlers.hint());
  document.getElementById('btn-wild').addEventListener('click', () => handlers.wild());
  document.getElementById('btn-pass').addEventListener('click', () => handlers.pass());
  document.getElementById('btn-how').addEventListener('click', () => handlers.showRules());
  document.getElementById('btn-start').addEventListener('click', () => handlers.start());
  document.getElementById('btn-again').addEventListener('click', () => handlers.start());
  document.addEventListener('keydown', (event) => {
    if (event.key === '?' ) handlers.showRules();
    if (event.key.toLowerCase() === 'h' && document.activeElement !== input) handlers.hint();
    if (event.key.toLowerCase() === 'w' && document.activeElement !== input) handlers.wild();
    if (event.key.toLowerCase() === 'p' && document.activeElement !== input) handlers.pass();
    if (event.key === 'Enter' && document.activeElement === document.body) handlers.start();
  });
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^a-zA-Z]/g, '');
  });
}
