# Заявки в Google Таблицу

Одна строка на заявку из формы, без имени, почты, телефона, магазина и текста. Номер строки есть в письме о заявке.
Записи Cal.com сюда не попадают. Включается переменной `LEADS_SHEET_URL` на Railway; пусто = выключено.

1. Таблица → Extensions → Apps Script, вставить код, Save.
2. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone. Authorize.
3. Адрес `https://script.google.com/macros/s/.../exec` вписать на Railway в `LEADS_SHEET_URL`. Адрес секретный: кто его знает, может дописать строку.
4. Влить ветку `leads-sheet` (код и Datenschutz вместе), отправить тестовую заявку, проверить строку.

```js
const HEAD = ['Дата', 'Номер', 'Тип', 'Страница', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'Качество (ставит Кирилл)'];
const KEYS = ['id', 'kind', 'page', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  // Text that starts like a formula stays text.
  const safe = (v) => String(v || '').slice(0, 300).replace(/^[=+\-@\t]/, "'$&");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEAD);
    sheet.appendRow([new Date()].concat(KEYS.map((k) => safe(data[k]))));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
```
