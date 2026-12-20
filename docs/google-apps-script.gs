/**
 * Приём заявок с сайта «Новогодний вечер РЕСО-Лизинг» в Google Таблицу.
 *
 * Установка (5 минут):
 * 1. Создайте Google Таблицу. Меню «Расширения → Apps Script».
 * 2. Удалите всё в файле Code.gs, вставьте этот код, нажмите «Сохранить».
 * 3. «Начать развёртывание → Новое развёртывание» → тип «Веб-приложение».
 *    Выполнять как: «От моего имени». У кого есть доступ: «Все».
 *    Нажмите «Начать развёртывание» и разрешите доступ к таблице.
 * 4. Скопируйте «URL веб-приложения» (заканчивается на /exec)
 *    и вставьте его в assets/js/config.js на сайте: endpoint: 'https://script.google.com/macros/s/…/exec'
 *
 * Если потом меняете этот код: «Начать развёртывание → Управление развёртываниями →
 * карандаш → Версия: новая версия → Развернуть». Адрес /exec при этом не меняется.
 */

// Необязательно: адрес почты для уведомления о каждой новой заявке ('' — без писем).
var NOTIFY_EMAIL = '';

var SHEET_NAME = 'Заявки';
var HEADERS = ['Дата и время', 'Фамилия и имя', 'Департамент', 'Повтор'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var name = clean_(data.fullName, 120);
    var dept = clean_(data.department, 120);
    if (!name || !dept) return json_({ ok: false, error: 'empty' });

    var sheet = sheet_();
    var key = (name + '|' + dept).toLowerCase();
    var last = sheet.getLastRow();
    var repeat = false;
    if (last > 1) {
      var rows = sheet.getRange(2, 2, last - 1, 2).getValues();
      repeat = rows.some(function (r) { return (String(r[0]) + '|' + String(r[1])).toLowerCase() === key; });
    }
    sheet.appendRow([new Date(), name, dept, repeat ? 'да' : '']);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'Новая регистрация: ' + name, name + '\n' + dept + (repeat ? '\n(повторная заявка)' : ''));
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Открытие адреса /exec в браузере просто показывает, что приём работает.
function doGet() {
  return json_({ ok: true, service: 'reso-leasing-registration' });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setColumnWidth(1, 160); sh.setColumnWidth(2, 260); sh.setColumnWidth(3, 320);
    sh.getRange('A:A').setNumberFormat('dd.MM.yyyy HH:mm');
  }
  return sh;
}

// Текст без переносов и без «=+-@» в начале (чтобы ячейку не приняли за формулу).
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  return s.replace(/^[=+\-@]+/, '');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
