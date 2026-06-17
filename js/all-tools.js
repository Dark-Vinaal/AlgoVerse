'use strict';

function getEl(id) {
  return document.getElementById(id);
}

function setResult(id, text, type) {
  var el = getEl(id);
  if (!el) return;
  el.textContent = text;
  el.className = 'tool-result' + (type ? ' tool-result--' + type : '');
}

function initBMI() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var heightCm = parseFloat(getEl('bmiHeight').value);
    var weight = parseFloat(getEl('bmiWeight').value);
    if (!heightCm || !weight || heightCm <= 0 || weight <= 0) {
      setResult('bmiResult', 'Please enter valid height and weight.', 'error');
      return;
    }
    var height = heightCm / 100;
    var bmi = weight / (height * height);
    var category = 'Normal weight';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi >= 25 && bmi < 30) category = 'Overweight';
    else if (bmi >= 30) category = 'Obese';
    setResult('bmiResult', 'BMI: ' + bmi.toFixed(2) + ' — ' + category, 'success');
  });
}

function initAverage() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var raw = getEl('averageInput').value.trim();
    if (!raw) {
      setResult('averageResult', 'Enter numbers separated by commas.', 'error');
      return;
    }
    var values = raw.split(',').map(function (v) { return parseFloat(v.trim()); });
    if (values.some(isNaN)) {
      setResult('averageResult', 'Invalid numbers detected.', 'error');
      return;
    }
    var sum = values.reduce(function (acc, val) { return acc + val; }, 0);
    setResult('averageResult', 'Average: ' + (sum / values.length).toFixed(2), 'success');
  });
}

function initPercentage() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var value = parseFloat(getEl('valueInput').value);
    var percent = parseFloat(getEl('percentInput').value);
    if (isNaN(value) || isNaN(percent)) {
      setResult('percentageResult', 'Enter valid numbers.', 'error');
      return;
    }
    var result = (value * percent) / 100;
    setResult(
      'percentageResult',
      percent + '% of ' + value + ' = ' + result.toFixed(2),
      'success'
    );
  });
}

function initAge() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var dob = getEl('dobInput').value;
    if (!dob) {
      setResult('ageResult', 'Please select your date of birth.', 'error');
      return;
    }
    var birth = new Date(dob);
    var today = new Date();
    if (birth > today) {
      setResult('ageResult', 'Date of birth cannot be in the future.', 'error');
      return;
    }
    var years = today.getFullYear() - birth.getFullYear();
    var months = today.getMonth() - birth.getMonth();
    var days = today.getDate() - birth.getDate();
    if (days < 0) {
      months -= 1;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    setResult(
      'ageResult',
      years + ' years, ' + months + ' months, ' + days + ' days old',
      'success'
    );
  });
}

function initScientific() {
  var display = getEl('sciDisplay');
  var expression = '';
  if (!display) return;

  function updateDisplay(val) {
    display.value = val;
  }

  document.querySelectorAll('.sci-key').forEach(function (key) {
    key.addEventListener('click', function () {
      var action = key.dataset.action;
      var val = key.dataset.val;

      if (action === 'clear') {
        expression = '';
        updateDisplay('');
        return;
      }
      if (action === 'backspace') {
        expression = expression.slice(0, -1);
        updateDisplay(expression);
        return;
      }
      if (action === 'equals') {
        try {
          var sanitized = expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)')
            .replace(/(\d+\.?\d*)\^(\d+\.?\d*)/g, 'Math.pow($1,$2)');

          if (!/^[\d+\-*/().\s]+$/.test(sanitized.replace(/Math\.sqrt|Math\.pow/g, ''))) {
            throw new Error('Invalid');
          }

          var result = Function('"use strict"; return (' + sanitized + ')')();
          if (!isFinite(result)) throw new Error('Invalid');
          expression = String(Number(Number(result).toFixed(8)));
          updateDisplay(expression);
        } catch (e) {
          updateDisplay('Error');
          expression = '';
        }
        return;
      }
      if (action === 'func') {
        expression += val;
        updateDisplay(expression);
        return;
      }
      expression += val;
      updateDisplay(expression);
    });
  });
}

function initPalindrome() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var value = getEl('palindromeInput').value.trim();
    if (!value) {
      setResult('palindromeResult', 'Enter some text.', 'error');
      return;
    }
    var normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '');
    var reversed = normalized.split('').reverse().join('');
    setResult(
      'palindromeResult',
      normalized === reversed ? 'Palindrome ✓' : 'Not a Palindrome ✗',
      normalized === reversed ? 'success' : 'error'
    );
  });
}

function initArmstrong() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var numStr = getEl('armstrongInput').value.trim();
    var num = parseInt(numStr, 10);
    if (isNaN(num) || num < 0) {
      setResult('armstrongResult', 'Enter a valid positive number.', 'error');
      return;
    }
    var power = numStr.length;
    var sum = 0;
    for (var i = 0; i < numStr.length; i++) {
      sum += Math.pow(parseInt(numStr[i], 10), power);
    }
    setResult(
      'armstrongResult',
      sum === num ? num + ' is an Armstrong Number ✓' : num + ' is not an Armstrong Number ✗',
      sum === num ? 'success' : 'error'
    );
  });
}

function initPrime() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var num = parseInt(getEl('primeInput').value, 10);
    if (isNaN(num) || num < 2) {
      setResult('primeResult', 'Enter an integer ≥ 2.', 'error');
      return;
    }
    var isPrime = true;
    for (var i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    setResult(
      'primeResult',
      isPrime ? num + ' is Prime ✓' : num + ' is not Prime ✗',
      isPrime ? 'success' : 'error'
    );
  });
}

function initOddEven() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var num = parseInt(getEl('oddEvenInput').value, 10);
    if (isNaN(num)) {
      setResult('oddEvenResult', 'Enter a valid integer.', 'error');
      return;
    }
    setResult('oddEvenResult', num % 2 === 0 ? 'Even Number' : 'Odd Number', 'success');
  });
}

function initPositiveNegative() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var num = parseFloat(getEl('positiveNegativeInput').value);
    if (isNaN(num)) {
      setResult('positiveNegativeResult', 'Enter a valid number.', 'error');
      return;
    }
    var result = num > 0 ? 'Positive Number' : num < 0 ? 'Negative Number' : 'Zero';
    setResult('positiveNegativeResult', result, 'success');
  });
}

function initLeapYear() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var year = parseInt(getEl('leapYearInput').value, 10);
    if (isNaN(year)) {
      setResult('leapYearResult', 'Enter a valid year.', 'error');
      return;
    }
    var isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    setResult(
      'leapYearResult',
      isLeap ? year + ' is a Leap Year ✓' : year + ' is not a Leap Year ✗',
      isLeap ? 'success' : 'error'
    );
  });
}

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function initFactorial() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var value = parseInt(getEl('factorialInput').value, 10);
    if (isNaN(value) || value < 0) {
      setResult('factorialResult', 'Enter a non-negative integer.', 'error');
      return;
    }
    if (value > 170) {
      setResult('factorialResult', 'Number too large to compute.', 'error');
      return;
    }
    setResult('factorialResult', value + '! = ' + factorial(value), 'success');
  });
}

function initFibonacci() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var count = parseInt(getEl('fibonacciInput').value, 10);
    if (isNaN(count) || count <= 0 || count > 50) {
      setResult('fibonacciResult', 'Enter a count between 1 and 50.', 'error');
      return;
    }
    var sequence = [];
    for (var i = 0; i < count; i++) {
      if (i === 0) sequence.push(0);
      else if (i === 1) sequence.push(1);
      else sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    setResult('fibonacciResult', sequence.join(', '), 'success');
  });
}

function initRecursionVisualizer() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var type = getEl('recursionType').value;
    var n = parseInt(getEl('recursionInput').value, 10);
    var output = getEl('recursionOutput');
    if (isNaN(n) || n < 0) {
      setResult('recursionResult', 'Enter a non-negative integer.', 'error');
      output.innerHTML = '';
      return;
    }
    var steps = [];

    function factSteps(num, depth) {
      var indent = '&nbsp;'.repeat(depth * 4);
      steps.push(indent + 'factorial(' + num + ') called');
      if (num <= 1) {
        steps.push(indent + '→ base case: return 1');
        return 1;
      }
      var result = num * factSteps(num - 1, depth + 1);
      steps.push(indent + '→ return ' + num + ' × ' + (result / num) + ' = ' + result);
      return result;
    }

    function fibSteps(num, depth) {
      var indent = '&nbsp;'.repeat(depth * 4);
      steps.push(indent + 'fib(' + num + ') called');
      if (num <= 1) {
        steps.push(indent + '→ base case: return ' + num);
        return num;
      }
      var a = fibSteps(num - 1, depth + 1);
      var b = fibSteps(num - 2, depth + 1);
      var result = a + b;
      steps.push(indent + '→ return ' + a + ' + ' + b + ' = ' + result);
      return result;
    }

    var result = type === 'factorial' ? factSteps(n, 0) : fibSteps(n, 0);
    output.innerHTML = steps.map(function (s) { return '<div class="recursion-step">' + s + '</div>'; }).join('');
    setResult('recursionResult', 'Result: ' + result, 'success');
  });
}

function initReverseString() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var value = getEl('reverseInput').value;
    if (!value) {
      setResult('reverseResult', 'Enter some text.', 'error');
      return;
    }
    setResult('reverseResult', 'Reversed: ' + value.split('').reverse().join(''), 'success');
  });
}

function initSumOfDigits() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var numStr = getEl('sumDigitsInput').value.trim();
    if (!/^\d+$/.test(numStr)) {
      setResult('sumDigitsResult', 'Enter a valid positive integer.', 'error');
      return;
    }
    var sum = numStr.split('').reduce(function (acc, d) { return acc + parseInt(d, 10); }, 0);
    setResult('sumDigitsResult', 'Sum of digits: ' + sum, 'success');
  });
}

function initWordCounter() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var text = getEl('wordInput').value.trim();
    if (!text) {
      setResult('wordResult', 'Enter some text.', 'error');
      return;
    }
    var words = text.split(/\s+/).filter(Boolean).length;
    var chars = text.length;
    setResult('wordResult', words + ' words · ' + chars + ' characters', 'success');
  });
}

function initStringReverser() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var value = getEl('stringReverserInput').value;
    if (!value) {
      setResult('stringReverserResult', 'Enter some text.', 'error');
      return;
    }
    setResult('stringReverserResult', value.split('').reverse().join(''), 'success');
  });
}

function initVowelCounter() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var text = getEl('vowelInput').value;
    if (!text) {
      setResult('vowelResult', 'Enter some text.', 'error');
      return;
    }
    var matches = text.match(/[aeiouAEIOU]/g);
    setResult('vowelResult', 'Vowels found: ' + (matches ? matches.length : 0), 'success');
  });
}

function initCharacterFrequency() {
  var btn = getEl('calcBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var text = getEl('charFreqInput').value;
    var output = getEl('charFreqOutput');
    if (!text) {
      setResult('charFreqResult', 'Enter some text.', 'error');
      output.innerHTML = '';
      return;
    }
    var freq = {};
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      freq[ch] = (freq[ch] || 0) + 1;
    }
    var rows = Object.keys(freq)
      .sort()
      .map(function (ch) {
        var display = ch === ' ' ? '(space)' : ch === '\n' ? '(newline)' : ch;
        return '<div class="freq-row"><span>' + display + '</span><span>' + freq[ch] + '</span></div>';
      });
    output.innerHTML = rows.join('');
    setResult('charFreqResult', Object.keys(freq).length + ' unique characters', 'success');
  });
}
