const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('выбор ответа показывает правильный результат', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /Сколько будет 2 \+ 2\?/);
  assert.match(html, /data-correct="true"/);
  assert.match(html, /data-correct="false"/);

  for (const [choice, expected] of [[0, 'Верно!'], [1, 'Неверно.']]) {
    const result = { textContent: '' };
    const buttons = [true, false].map(correct => ({
      dataset: { correct: String(correct) },
      disabled: false,
      addEventListener(_, listener) { this.click = () => listener({ currentTarget: this }); },
    }));
    const document = { querySelectorAll: () => buttons, querySelector: () => result };
    vm.runInNewContext(fs.readFileSync('quiz.js', 'utf8'), { document });
    buttons[choice].click();
    assert.equal(result.textContent, expected);
    assert.ok(buttons.every(button => button.disabled));
  }
});
