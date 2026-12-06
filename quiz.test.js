const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('выбор ответа показывает правильный результат', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /Сколько будет 2 \+ 2\?/);
  assert.match(html, /data-correct="true"/);
  assert.match(html, /data-correct="false"/);

  const listeners = [];
  const result = { textContent: '' };
  const document = {
    querySelectorAll: () => [true, false].map(correct => ({
      addEventListener: (_, listener) => listeners.push(() => listener({ currentTarget: { dataset: { correct: String(correct) } } })),
    })),
    querySelector: () => result,
  };
  vm.runInNewContext(fs.readFileSync('quiz.js', 'utf8'), { document });
  listeners[0]();
  assert.equal(result.textContent, 'Верно!');
  listeners[1]();
  assert.equal(result.textContent, 'Неверно. Попробуйте ещё раз.');
});
