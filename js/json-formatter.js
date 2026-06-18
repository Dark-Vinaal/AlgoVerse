'use strict';

function initJsonFormatter() {
  var input = document.getElementById('jsonInput');
  var output = document.getElementById('jsonOutput');
  var formatBtn = document.getElementById('formatJsonBtn');
  var minifyBtn = document.getElementById('minifyJsonBtn');
  var clearBtn = document.getElementById('clearJsonBtn');

  function writeResult(text, type) {
    output.value = type === 'error' ? '' : text;
    setResult('jsonResult', type === 'error' ? text : 'Valid JSON processed successfully.', type);
  }

  function parseJson() {
    var raw = input.value.trim();
    if (!raw) throw new Error('Paste JSON before formatting.');
    return JSON.parse(raw);
  }

  formatBtn.addEventListener('click', function () {
    try {
      writeResult(JSON.stringify(parseJson(), null, 2), 'success');
    } catch (err) {
      writeResult('Invalid JSON: ' + err.message, 'error');
    }
  });

  minifyBtn.addEventListener('click', function () {
    try {
      writeResult(JSON.stringify(parseJson()), 'success');
    } catch (err) {
      writeResult('Invalid JSON: ' + err.message, 'error');
    }
  });

  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    setResult('jsonResult', 'JSON workspace cleared.', '');
  });
}
