'use strict';

function initUuidGenerator() {
  var btn = document.getElementById('generateUuidBtn');
  var copyBtn = document.getElementById('copyUuidBtn');

  function fallbackUuidV4() {
    var bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    var hex = Array.prototype.map.call(bytes, function (b) {
      return b.toString(16).padStart(2, '0');
    }).join('');
    return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' +
      hex.slice(16, 20) + '-' + hex.slice(20);
  }

  btn.addEventListener('click', function () {
    var uuid = crypto.randomUUID ? crypto.randomUUID() : fallbackUuidV4();
    setResult('uuidResult', uuid, 'success');
  });

  copyBtn.addEventListener('click', function () {
    var uuid = document.getElementById('uuidResult').textContent.trim();
    if (!uuid || uuid.indexOf('-') === -1) {
      setResult('uuidResult', 'Generate a UUID before copying.', 'error');
      return;
    }
    navigator.clipboard.writeText(uuid);
  });
}
