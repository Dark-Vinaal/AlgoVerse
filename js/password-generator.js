'use strict';

function initPasswordGenerator() {
  var lengthInput = document.getElementById('passwordLength');
  var lengthValue = document.getElementById('passwordLengthValue');
  var btn = document.getElementById('generatePasswordBtn');
  var copyBtn = document.getElementById('copyPasswordBtn');

  var groups = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{};:,.?'
  };

  function randomChar(pool) {
    var bytes = new Uint32Array(1);
    crypto.getRandomValues(bytes);
    return pool[bytes[0] % pool.length];
  }

  function shuffle(chars) {
    for (var i = chars.length - 1; i > 0; i--) {
      var bytes = new Uint32Array(1);
      crypto.getRandomValues(bytes);
      var j = bytes[0] % (i + 1);
      var tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    return chars;
  }

  lengthInput.addEventListener('input', function () {
    lengthValue.textContent = lengthInput.value;
  });

  btn.addEventListener('click', function () {
    var selected = Object.keys(groups).filter(function (key) {
      return document.getElementById('password' + key[0].toUpperCase() + key.slice(1)).checked;
    });

    if (!selected.length) {
      setResult('passwordResult', 'Select at least one character group.', 'error');
      return;
    }

    var length = parseInt(lengthInput.value, 10);
    var pool = selected.map(function (key) { return groups[key]; }).join('');
    var chars = selected.map(function (key) { return randomChar(groups[key]); });

    while (chars.length < length) chars.push(randomChar(pool));
    setResult('passwordResult', shuffle(chars).join(''), 'success');
  });

  copyBtn.addEventListener('click', function () {
    var password = document.getElementById('passwordResult').textContent.trim();
    if (!password || password.indexOf('Select') === 0) return;
    navigator.clipboard.writeText(password);
  });
}
