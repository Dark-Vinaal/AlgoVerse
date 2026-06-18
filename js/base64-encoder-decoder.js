'use strict';

function initBase64Tool() {
  var btn = document.getElementById('base64Btn');
  var swapBtn = document.getElementById('swapBase64Btn');

  function encodeUtf8(text) {
    return btoa(unescape(encodeURIComponent(text)));
  }

  function decodeUtf8(text) {
    return decodeURIComponent(escape(atob(text)));
  }

  btn.addEventListener('click', function () {
    var mode = document.getElementById('base64Mode').value;
    var input = document.getElementById('base64Input').value;
    if (!input) {
      setResult('base64Result', 'Enter text to convert.', 'error');
      return;
    }

    try {
      var output = mode === 'encode' ? encodeUtf8(input) : decodeUtf8(input.trim());
      document.getElementById('base64Output').value = output;
      setResult('base64Result', 'Conversion completed.', 'success');
    } catch (err) {
      document.getElementById('base64Output').value = '';
      setResult('base64Result', 'Invalid Base64 input.', 'error');
    }
  });

  swapBtn.addEventListener('click', function () {
    var input = document.getElementById('base64Input');
    var output = document.getElementById('base64Output');
    var mode = document.getElementById('base64Mode');
    input.value = output.value;
    output.value = '';
    mode.value = mode.value === 'encode' ? 'decode' : 'encode';
    setResult('base64Result', 'Mode swapped.', '');
  });
}
