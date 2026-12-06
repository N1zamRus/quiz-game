const result = document.querySelector('#result');

document.querySelectorAll('[data-correct]').forEach((button) => {
  button.addEventListener('click', (event) => {
    result.textContent = event.currentTarget.dataset.correct === 'true'
      ? 'Верно!'
      : 'Неверно. Попробуйте ещё раз.';
  });
});
