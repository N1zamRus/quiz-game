const result = document.querySelector('#result');

const buttons = document.querySelectorAll('[data-correct]');

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    result.textContent = event.currentTarget.dataset.correct === 'true'
      ? 'Верно!'
      : 'Неверно.';
    buttons.forEach((answer) => { answer.disabled = true; });
  });
});
