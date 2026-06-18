'use strict';

function initQrCodeGenerator() {
  var btn = document.getElementById('generateQrBtn');

  btn.addEventListener('click', function () {
    var text = document.getElementById('qrInput').value.trim();
    if (!text) {
      setResult('qrStatus', 'Enter text or a URL to generate a QR code.', 'error');
      document.getElementById('qrResult').innerHTML = '';
      return;
    }
    if (new TextEncoder().encode(text).length > 17) {
      setResult('qrStatus', 'This offline QR tool supports up to 17 bytes. Try shorter text or a compact URL.', 'error');
      document.getElementById('qrResult').innerHTML = '';
      return;
    }

    var matrix = buildQrVersionOne(text);
    document.getElementById('qrResult').innerHTML = renderQrSvg(matrix, 8);
    setResult('qrStatus', 'QR code generated successfully.', 'success');
  });
}

function buildQrVersionOne(text) {
  var size = 21;
  var matrix = createMatrix(size, null);
  var reserved = createMatrix(size, false);

  placeFinder(matrix, reserved, 0, 0);
  placeFinder(matrix, reserved, 14, 0);
  placeFinder(matrix, reserved, 0, 14);
  placeTiming(matrix, reserved);
  matrix[13][8] = true;
  reserved[13][8] = true;

  var data = createDataCodewords(text);
  var ec = reedSolomon(data, 7);
  placeDataBits(matrix, reserved, codewordsToBits(data.concat(ec)));
  placeFormatBits(matrix, reserved);

  return matrix;
}

function createMatrix(size, value) {
  var rows = [];
  for (var y = 0; y < size; y++) {
    rows[y] = [];
    for (var x = 0; x < size; x++) rows[y][x] = value;
  }
  return rows;
}

function placeFinder(matrix, reserved, x, y) {
  for (var dy = -1; dy <= 7; dy++) {
    for (var dx = -1; dx <= 7; dx++) {
      var xx = x + dx;
      var yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= 21 || yy >= 21) continue;
      reserved[yy][xx] = true;
      var inOuter = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6;
      var inCenter = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      matrix[yy][xx] = inOuter && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || inCenter);
    }
  }
}

function placeTiming(matrix, reserved) {
  for (var i = 8; i <= 12; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
    reserved[6][i] = true;
    reserved[i][6] = true;
  }
}

function createDataCodewords(text) {
  var bytes = Array.prototype.slice.call(new TextEncoder().encode(text));
  var bits = [0, 1, 0, 0];
  appendBits(bits, bytes.length, 8);
  bytes.forEach(function (byte) { appendBits(bits, byte, 8); });
  appendBits(bits, 0, Math.min(4, 152 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  var data = [];
  for (var i = 0; i < bits.length; i += 8) {
    data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  }
  var pads = [0xec, 0x11];
  var padIndex = 0;
  while (data.length < 19) {
    data.push(pads[padIndex % 2]);
    padIndex++;
  }
  return data;
}

function appendBits(bits, value, length) {
  for (var i = length - 1; i >= 0; i--) bits.push((value >> i) & 1);
}

function codewordsToBits(codewords) {
  var bits = [];
  codewords.forEach(function (word) { appendBits(bits, word, 8); });
  return bits;
}

function reedSolomon(data, ecLength) {
  var generator = rsGenerator(ecLength);
  var result = data.slice();
  for (var i = 0; i < ecLength; i++) result.push(0);

  for (var j = 0; j < data.length; j++) {
    var coef = result[j];
    if (coef === 0) continue;
    for (var k = 0; k < generator.length; k++) {
      result[j + k] ^= gfMul(generator[k], coef);
    }
  }
  return result.slice(result.length - ecLength);
}

function rsGenerator(degree) {
  var poly = [1];
  for (var i = 0; i < degree; i++) {
    poly = polyMul(poly, [1, gfPow(2, i)]);
  }
  return poly;
}

function polyMul(a, b) {
  var out = new Array(a.length + b.length - 1).fill(0);
  for (var i = 0; i < a.length; i++) {
    for (var j = 0; j < b.length; j++) {
      out[i + j] ^= gfMul(a[i], b[j]);
    }
  }
  return out;
}

function gfPow(x, power) {
  var result = 1;
  for (var i = 0; i < power; i++) result = gfMul(result, x);
  return result;
}

function gfMul(a, b) {
  var result = 0;
  while (b > 0) {
    if (b & 1) result ^= a;
    a <<= 1;
    if (a & 0x100) a ^= 0x11d;
    b >>= 1;
  }
  return result;
}

function placeDataBits(matrix, reserved, bits) {
  var bitIndex = 0;
  var direction = -1;

  for (var x = 20; x > 0; x -= 2) {
    if (x === 6) x--;
    var y = direction === -1 ? 20 : 0;
    while (y >= 0 && y < 21) {
      for (var col = 0; col < 2; col++) {
        var xx = x - col;
        if (reserved[y][xx]) continue;
        var bit = bitIndex < bits.length ? bits[bitIndex] : 0;
        var mask = (y + xx) % 2 === 0;
        matrix[y][xx] = Boolean(bit) !== mask;
        bitIndex++;
      }
      y += direction;
    }
    direction *= -1;
  }
}

function placeFormatBits(matrix, reserved) {
  var bits = '111011111000100'.split('').map(function (b) { return b === '1'; });
  var positionsA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  var positionsB = [[20,8],[19,8],[18,8],[17,8],[16,8],[15,8],[14,8],[8,20],[8,19],[8,18],[8,17],[8,16],[8,15],[8,14],[8,13]];
  positionsA.forEach(function (pos, i) {
    matrix[pos[1]][pos[0]] = bits[i];
    reserved[pos[1]][pos[0]] = true;
  });
  positionsB.forEach(function (pos, i) {
    matrix[pos[1]][pos[0]] = bits[i];
    reserved[pos[1]][pos[0]] = true;
  });
}

function renderQrSvg(matrix, scale) {
  var quiet = 4;
  var size = matrix.length + quiet * 2;
  var svg = '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + (size * scale) + '" height="' + (size * scale) + '" role="img" aria-label="Generated QR code">';
  svg += '<rect width="100%" height="100%" fill="#fff"/>';
  for (var y = 0; y < matrix.length; y++) {
    for (var x = 0; x < matrix.length; x++) {
      if (matrix[y][x]) {
        svg += '<rect x="' + (x + quiet) + '" y="' + (y + quiet) + '" width="1" height="1" fill="#050816"/>';
      }
    }
  }
  return svg + '</svg>';
}
