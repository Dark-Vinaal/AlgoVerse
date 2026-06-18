'use strict';

function initEducation() {
  var stack = document.getElementById('eduStack');
  if (!stack) return;

  var toolId = stack.getAttribute('data-tool');
  var data = EDUCATION_DATA[toolId];
  if (!data) return;

  stack.innerHTML =
    buildLearningCard(data.learning) +
    buildVisualizerCard() +
    (RECURSION_TOOLS.indexOf(toolId) !== -1 ? buildRecursionCard() : '') +
    buildCodeCard(toolId, data.code);

  initCopyButtons();
  initCodeTabs();
  hookCalculator(toolId);
  showVisualizerPlaceholder();
}

function buildVisualizerCard() {
  return (
    '<section class="edu-card edu-card--viz">' +
    '<h3 class="edu-card__title">Algorithm Visualization</h3>' +
    '<p class="edu-card__hint">Run the calculator above to see a step-by-step breakdown.</p>' +
    '<div class="edu-viz" id="eduVisualizer">' +
    '<p class="edu-viz__placeholder">Enter values and click Calculate to visualize the algorithm.</p>' +
    '</div></section>'
  );
}

function buildRecursionCard() {
  return (
    '<section class="edu-card edu-card--recursion" id="eduRecursionSection">' +
    '<h3 class="edu-card__title">Recursion Playground</h3>' +
    '<p class="edu-card__hint">Explore the recursive call tree and return path.</p>' +
    '<div class="edu-recursion">' +
    '<div class="edu-recursion__col">' +
    '<h4 class="edu-recursion__label">Call Tree</h4>' +
    '<pre class="edu-recursion__tree" id="eduRecursionTree">Calculate to see the call tree.</pre>' +
    '</div>' +
    '<div class="edu-recursion__col">' +
    '<h4 class="edu-recursion__label">Return Path</h4>' +
    '<pre class="edu-recursion__returns" id="eduRecursionReturns">Results unwind here after base case.</pre>' +
    '</div></div></section>'
  );
}

function buildCodeCard(toolId, code) {
  var snippets = normalizeCodeSnippets(toolId, code);
  return (
    '<section class="edu-card edu-card--code">' +
    '<div class="edu-card__header">' +
    '<h3 class="edu-card__title">Code Preview</h3>' +
    '<button type="button" class="btn-copy" data-code="' + escapeAttr(snippets.javascript) + '">Copy Code</button>' +
    '</div>' +
    '<div class="code-tabs" data-code-tabs>' +
    '<div class="code-tabs__buttons" role="tablist">' +
    codeTabButton('html', 'HTML', true) +
    codeTabButton('css', 'CSS', false) +
    codeTabButton('javascript', 'JavaScript', false) +
    '</div>' +
    codeTabPanel('html', snippets.html, true) +
    codeTabPanel('css', snippets.css, false) +
    codeTabPanel('javascript', snippets.javascript, false) +
    '</div>' +
    '</section>'
  );
}

function normalizeCodeSnippets(toolId, code) {
  if (typeof code === 'object') {
    return {
      html: code.html || defaultHtmlSnippet(toolId),
      css: code.css || defaultCssSnippet(),
      javascript: code.javascript || code.js || ''
    };
  }
  return {
    html: defaultHtmlSnippet(toolId),
    css: defaultCssSnippet(),
    javascript: code || ''
  };
}

function defaultHtmlSnippet(toolId) {
  return '<div class="tool-panel" data-tool="' + toolId + '">\n' +
    '  <div class="form-group">\n' +
    '    <label for="input">Enter input</label>\n' +
    '    <input id="input" type="text" />\n' +
    '  </div>\n' +
    '  <button class="btn-primary" id="calcBtn">Calculate</button>\n' +
    '  <div class="tool-result" id="result"></div>\n' +
    '</div>';
}

function defaultCssSnippet() {
  return '.tool-panel {\n' +
    '  background: var(--bg-glass);\n' +
    '  border: 1px solid var(--border-glass);\n' +
    '  border-radius: var(--radius);\n' +
    '  padding: 36px 32px;\n' +
    '}\n\n' +
    '.tool-result {\n' +
    '  margin-top: 20px;\n' +
    '  padding: 14px 18px;\n' +
    '  border-radius: var(--radius-sm);\n' +
    '}';
}

function codeTabButton(tab, label, active) {
  return '<button type="button" class="code-tabs__button' + (active ? ' active' : '') +
    '" data-tab="' + tab + '" role="tab">' + label + '</button>';
}

function codeTabPanel(tab, code, active) {
  return '<pre class="code-block code-tabs__panel' + (active ? ' active' : '') +
    '" data-panel="' + tab + '"><code>' + highlightCode(code) + '</code></pre>';
}

function buildLearningCard(learning) {
  return (
    '<section class="edu-card edu-card--learn">' +
    '<h3 class="edu-card__title">Learning Section</h3>' +
    '<div class="learn-block"><h4 class="learn-block__heading">What is it?</h4><p>' + learning.whatIsIt + '</p></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">How does it work?</h4><p>' + learning.howItWorks + '</p></div>' +
    '<div class="learn-block learn-block--formula"><h4 class="learn-block__heading">Formula</h4><p class="learn-formula">' + learning.formula + '</p></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">Examples</h4><ul class="learn-list">' +
    learning.examples.map(function (ex) { return '<li>' + ex + '</li>'; }).join('') +
    '</ul></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">Real World Applications</h4><p>' + learning.realWorld + '</p></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">Why is it used?</h4><p>' + learning.whyImportant + '</p></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">Advantages</h4><p>' + (learning.advantages || 'Simple to understand, fast to run, and useful as a building block for larger real-world applications.') + '</p></div>' +
    '<div class="learn-block"><h4 class="learn-block__heading">Limitations</h4><p>' + (learning.limitations || 'This learning-focused implementation favors clarity. Production systems may need stronger validation, broader edge-case handling, or specialized libraries depending on the use case.') + '</p></div>' +
    '<div class="learn-complexity">' +
    '<div class="learn-complexity__box"><h4 class="learn-block__heading">Time Complexity</h4>' +
    '<div class="complexity-grid">' +
    complexityRow('Best Case', learning.timeComplexity.best) +
    complexityRow('Average Case', learning.timeComplexity.average) +
    complexityRow('Worst Case', learning.timeComplexity.worst) +
    '</div></div>' +
    '<div class="learn-complexity__box"><h4 class="learn-block__heading">Space Complexity</h4>' +
    '<p class="learn-formula">' + learning.spaceComplexity + '</p></div>' +
    '</div></section>'
  );
}

function complexityRow(label, value) {
  return '<div class="complexity-row"><span>' + label + '</span><span class="complexity-val">' + value + '</span></div>';
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function highlightCode(code) {
  var escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return escaped
    .replace(/(\/\/.*)$/gm, '<span class="tok-comment">$1</span>')
    .replace(/('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g, '<span class="tok-string">$1</span>')
    .replace(/\b(function|if|else|return|for|const|let|var|of|new|typeof)\b/g, '<span class="tok-keyword">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-number">$1</span>')
    .replace(/\b(Math\.\w+|parseInt|parseFloat|isNaN|isFinite|Function)\b/g, '<span class="tok-builtin">$1</span>');
}

function initCopyButtons() {
  document.querySelectorAll('.btn-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var raw = btn.getAttribute('data-code')
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&amp;/g, '&');
      navigator.clipboard.writeText(raw).then(function () {
        var original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('btn-copy--done');
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('btn-copy--done');
        }, 2000);
      });
    });
  });
}

function initCodeTabs() {
  document.querySelectorAll('[data-code-tabs]').forEach(function (tabs) {
    var buttons = tabs.querySelectorAll('.code-tabs__button');
    var panels = tabs.querySelectorAll('.code-tabs__panel');
    var copy = tabs.closest('.edu-card').querySelector('.btn-copy');

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var tab = button.getAttribute('data-tab');
        buttons.forEach(function (btn) { btn.classList.toggle('active', btn === button); });
        panels.forEach(function (panel) {
          var isActive = panel.getAttribute('data-panel') === tab;
          panel.classList.toggle('active', isActive);
          if (isActive && copy) copy.setAttribute('data-code', escapeAttr(panel.textContent));
        });
      });
    });
  });
}

function showVisualizerPlaceholder() {
  var viz = document.getElementById('eduVisualizer');
  if (viz) viz.innerHTML = '<p class="edu-viz__placeholder">Enter values and click Calculate to visualize the algorithm.</p>';
}

function hookCalculator(toolId) {
  var calcBtn = document.getElementById('calcBtn');
  if (calcBtn) {
    calcBtn.addEventListener('click', function () {
      setTimeout(function () { updateEducationVisuals(toolId); }, 50);
    });
  }

  if (toolId === 'scientific-calculator') {
    document.querySelectorAll('.sci-key[data-action="equals"]').forEach(function (key) {
      key.addEventListener('click', function () {
        setTimeout(function () { updateEducationVisuals(toolId); }, 50);
      });
    });
  }
}

function updateEducationVisuals(toolId) {
  var viz = document.getElementById('eduVisualizer');
  if (!viz) return;

  var visualizers = {
    'bmi-calculator': vizBMI,
    'average-calculator': vizAverage,
    'percentage-calculator': vizPercentage,
    'age-calculator': vizAge,
    'scientific-calculator': vizScientific,
    'palindrome-checker': vizPalindrome,
    'armstrong-number': vizArmstrong,
    'prime-checker': vizPrime,
    'odd-even': vizOddEven,
    'positive-negative': vizPositiveNegative,
    'leap-year': vizLeapYear,
    'factorial': vizFactorial,
    'fibonacci': vizFibonacci,
    'recursion-visualizer': vizRecursionTool,
    'reverse-string': vizReverseString,
    'sum-of-digits': vizSumOfDigits,
    'word-counter': vizWordCounter,
    'string-reverser': vizStringReverser,
    'vowel-counter': vizVowelCounter,
    'character-frequency': vizCharFrequency,
    'json-formatter': vizJsonFormatter,
    'uuid-generator': vizUuidGenerator,
    'base64-encoder-decoder': vizBase64,
    'password-generator': vizPasswordGenerator,
    'qr-code-generator': vizQrCode
  };

  var fn = visualizers[toolId];
  if (fn) fn(viz);

  if (RECURSION_TOOLS.indexOf(toolId) !== -1) {
    updateRecursionPlayground(toolId);
  }
}

function vizStep(lines) {
  return lines.map(function (line, i) {
    return '<div class="edu-viz__step edu-viz__step--animate" style="animation-delay:' + (i * 0.08) + 's">' +
      (line.indexOf('↓') === 0 ? '<span class="edu-viz__arrow">↓</span>' : line) + '</div>';
  }).join('');
}

function vizError(viz, msg) {
  viz.innerHTML = '<p class="edu-viz__placeholder edu-viz__placeholder--error">' + msg + '</p>';
}

function getResultEl() {
  return document.querySelector('.tool-result--success');
}

function vizBMI(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter valid height and weight to visualize.');
  var h = parseFloat(document.getElementById('bmiHeight').value);
  var w = parseFloat(document.getElementById('bmiWeight').value);
  if (!h || !w) return;
  var hm = (h / 100).toFixed(2);
  var bmi = (w / (hm * hm)).toFixed(2);
  viz.innerHTML = vizStep([
    'BMI = Weight ÷ Height²',
    '↓',
    'Height = ' + h + ' cm = ' + hm + ' m',
    '↓',
    'BMI = ' + w + ' ÷ (' + hm + ' × ' + hm + ')',
    '↓',
    'BMI = ' + w + ' ÷ ' + (hm * hm).toFixed(4),
    '↓',
    'BMI = ' + bmi
  ]);
}

function vizAverage(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter valid numbers to visualize.');
  var raw = document.getElementById('averageInput').value.trim();
  var values = raw.split(',').map(function (v) { return parseFloat(v.trim()); });
  if (values.some(isNaN)) return;
  var sum = values.reduce(function (a, b) { return a + b; }, 0);
  var avg = (sum / values.length).toFixed(2);
  viz.innerHTML = vizStep([
    'Sum = ' + values.join(' + ') + ' = ' + sum,
    '↓',
    'Count = ' + values.length,
    '↓',
    'Average = ' + sum + ' ÷ ' + values.length,
    '↓',
    'Average = ' + avg
  ]);
}

function vizPercentage(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter valid values to visualize.');
  var val = parseFloat(document.getElementById('valueInput').value);
  var pct = parseFloat(document.getElementById('percentInput').value);
  if (isNaN(val) || isNaN(pct)) return;
  var result = ((val * pct) / 100).toFixed(2);
  viz.innerHTML = vizStep([
    pct + '% of ' + val,
    '↓',
    'Result = (' + val + ' × ' + pct + ') ÷ 100',
    '↓',
    'Result = ' + (val * pct).toFixed(2) + ' ÷ 100',
    '↓',
    'Result = ' + result
  ]);
}

function vizAge(viz) {
  if (!getResultEl()) return vizError(viz, 'Select a valid date of birth to visualize.');
  var dob = document.getElementById('dobInput').value;
  if (!dob) return;
  var birth = new Date(dob);
  var today = new Date();
  viz.innerHTML = vizStep([
    'Birth Date: ' + dob,
    'Today: ' + today.toISOString().split('T')[0],
    '↓',
    'Compute year, month, day difference',
    '↓',
    'Adjust for negative days/months (calendar borrowing)',
    '↓',
    document.getElementById('ageResult').textContent
  ]);
}

function vizScientific(viz) {
  var display = document.getElementById('sciDisplay');
  if (!display || display.value === 'Error' || !display.value) {
    return vizError(viz, 'Enter an expression and press = to visualize.');
  }
  viz.innerHTML = vizStep([
    'Expression evaluated',
    '↓',
    'Sanitize symbols (× → *, ÷ → /, √, ^)',
    '↓',
    'Apply operator precedence',
    '↓',
    'Result = ' + display.value
  ]);
}

function vizPalindrome(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var value = document.getElementById('palindromeInput').value.trim();
  var normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '');
  var reversed = normalized.split('').reverse().join('');
  var isPal = normalized === reversed;
  viz.innerHTML = vizStep([
    'Input: ' + value,
    '↓',
    'Normalize (lowercase, remove symbols): ' + (normalized || '(empty)'),
    '↓',
    'Reverse: ' + reversed,
    '↓',
    'Compare: ' + (isPal ? 'Match → Palindrome ✓' : 'No match → Not a Palindrome ✗')
  ]);
}

function vizArmstrong(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a valid number to visualize.');
  var numStr = document.getElementById('armstrongInput').value.trim();
  var power = numStr.length;
  var parts = [];
  var sum = 0;
  for (var i = 0; i < numStr.length; i++) {
    var d = parseInt(numStr[i], 10);
    var p = Math.pow(d, power);
    parts.push(d + '^' + power + ' = ' + p);
    sum += p;
  }
  viz.innerHTML = vizStep([
    'Number: ' + numStr + ' (' + power + ' digits)',
    '↓',
    parts.join(', '),
    '↓',
    'Sum = ' + sum,
    '↓',
    sum === parseInt(numStr, 10) ? numStr + ' is Armstrong ✓' : numStr + ' is not Armstrong ✗'
  ]);
}

function vizPrime(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter an integer ≥ 2 to visualize.');
  var num = parseInt(document.getElementById('primeInput').value, 10);
  var checks = [];
  var isPrime = true;
  for (var i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      checks.push(num + ' ÷ ' + i + ' = ' + (num / i) + ' (no remainder → composite)');
      isPrime = false;
      break;
    } else {
      checks.push(num + ' mod ' + i + ' ≠ 0 ✓');
    }
  }
  if (checks.length > 6) checks = checks.slice(0, 3).concat(['...', checks[checks.length - 1]]);
  viz.innerHTML = vizStep([
    'Test divisibility from 2 to √' + num + ' (' + Math.floor(Math.sqrt(num)) + ')',
    '↓'
  ].concat(checks).concat(['↓', isPrime ? num + ' is Prime ✓' : num + ' is not Prime ✗']));
}

function vizOddEven(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a number to visualize.');
  var num = parseInt(document.getElementById('oddEvenInput').value, 10);
  viz.innerHTML = vizStep([
    'Number: ' + num,
    '↓',
    num + ' mod 2 = ' + (num % 2),
    '↓',
    num % 2 === 0 ? 'Even (remainder is 0)' : 'Odd (remainder is 1)'
  ]);
}

function vizPositiveNegative(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a number to visualize.');
  var num = parseFloat(document.getElementById('positiveNegativeInput').value);
  var branch = num > 0 ? 'num > 0 → Positive' : num < 0 ? 'num < 0 → Negative' : 'num = 0 → Zero';
  viz.innerHTML = vizStep(['Number: ' + num, '↓', branch]);
}

function vizLeapYear(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a year to visualize.');
  var year = parseInt(document.getElementById('leapYearInput').value, 10);
  var div4 = year % 4 === 0;
  var div100 = year % 100 === 0;
  var div400 = year % 400 === 0;
  var isLeap = (div4 && !div100) || div400;
  viz.innerHTML = vizStep([
    'Year: ' + year,
    '↓',
    year + ' mod 4 = ' + (year % 4) + (div4 ? ' (divisible by 4)' : ' (not divisible by 4)'),
    '↓',
    year + ' mod 100 = ' + (year % 100) + (div100 ? ' (century year)' : ''),
    '↓',
    year + ' mod 400 = ' + (year % 400) + (div400 ? ' (divisible by 400)' : ''),
    '↓',
    isLeap ? year + ' is a Leap Year ✓' : year + ' is not a Leap Year ✗'
  ]);
}

function vizFactorial(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a non-negative integer to visualize.');
  var n = parseInt(document.getElementById('factorialInput').value, 10);
  if (n > 20) {
    viz.innerHTML = vizStep([n + '!', '↓', 'Result = ' + factorial(n)]);
    return;
  }
  var chain = [];
  for (var i = n; i >= 1; i--) chain.push(i);
  var result = factorial(n);
  viz.innerHTML = vizStep([
    n + '!',
    '↓',
    chain.join(' × '),
    '↓',
    String(result)
  ]);
}

function vizFibonacci(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a valid count to visualize.');
  var count = parseInt(document.getElementById('fibonacciInput').value, 10);
  var lines = [];
  var seq = [];
  for (var i = 0; i < count && i < 12; i++) {
    if (i === 0) seq.push(0);
    else if (i === 1) seq.push(1);
    else seq.push(seq[i - 1] + seq[i - 2]);
    lines.push('Step ' + (i + 1) + ': ' + seq.join(' '));
  }
  if (count > 12) lines.push('... (' + count + ' terms total)');
  viz.innerHTML = vizStep(lines.concat(['↓', 'Sequence: ' + document.getElementById('fibonacciResult').textContent]));
}

function vizRecursionTool(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a value to visualize.');
  var type = document.getElementById('recursionType').value;
  var n = parseInt(document.getElementById('recursionInput').value, 10);
  viz.innerHTML = vizStep([
    'Algorithm: ' + (type === 'factorial' ? 'Factorial' : 'Fibonacci'),
    '↓',
    'Input n = ' + n,
    '↓',
    'See call stack in calculator output above',
    '↓',
    document.getElementById('recursionResult').textContent
  ]);
}

function vizReverseString(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var value = document.getElementById('reverseInput').value;
  var chars = value.split('');
  var steps = ['Input: "' + value + '"', '↓'];
  for (var i = 0; i < Math.min(chars.length, 8); i++) {
    steps.push('Char ' + (i + 1) + ': "' + chars[i] + '" → position ' + (chars.length - i));
  }
  if (chars.length > 8) steps.push('...');
  steps.push('↓', 'Reversed: "' + value.split('').reverse().join('') + '"');
  viz.innerHTML = vizStep(steps);
}

function vizSumOfDigits(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter a valid integer to visualize.');
  var numStr = document.getElementById('sumDigitsInput').value.trim();
  var parts = numStr.split('').map(function (d) { return parseInt(d, 10); });
  viz.innerHTML = vizStep([
    'Number: ' + numStr,
    '↓',
    'Digits: ' + parts.join(', '),
    '↓',
    parts.join(' + ') + ' = ' + parts.reduce(function (a, b) { return a + b; }, 0)
  ]);
}

function vizWordCounter(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var text = document.getElementById('wordInput').value.trim();
  viz.innerHTML = vizStep([
    'Input length: ' + text.length + ' characters',
    '↓',
    'Split on whitespace: /\\s+/',
    '↓',
    'Filter empty tokens',
    '↓',
    document.getElementById('wordResult').textContent
  ]);
}

function vizStringReverser(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var value = document.getElementById('stringReverserInput').value;
  viz.innerHTML = vizStep([
    'Input: "' + value + '"',
    '↓',
    'split("") → [' + value.split('').map(function (c) { return '"' + c + '"'; }).slice(0, 10).join(', ') +
      (value.length > 10 ? ', ...' : '') + ']',
    '↓',
    'reverse() → reorder array',
    '↓',
    'join("") → "' + value.split('').reverse().join('') + '"'
  ]);
}

function vizVowelCounter(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var text = document.getElementById('vowelInput').value;
  var matches = text.match(/[aeiouAEIOU]/g) || [];
  viz.innerHTML = vizStep([
    'Scan: /[aeiouAEIOU]/g',
    '↓',
    'Matches found: ' + (matches.length ? matches.join(', ') : '(none)'),
    '↓',
    'Total vowels: ' + matches.length
  ]);
}

function vizCharFrequency(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter text to visualize.');
  var text = document.getElementById('charFreqInput').value;
  var freq = {};
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    freq[ch] = (freq[ch] || 0) + 1;
  }
  var lines = Object.keys(freq).sort().slice(0, 8).map(function (ch) {
    var d = ch === ' ' ? '(space)' : ch;
    return "'" + d + "' → " + freq[ch];
  });
  if (Object.keys(freq).length > 8) lines.push('...');
  viz.innerHTML = vizStep(['Iterate each character', '↓'].concat(lines).concat(['↓', Object.keys(freq).length + ' unique characters']));
}

function vizJsonFormatter(viz) {
  if (!getResultEl()) return vizError(viz, 'Enter valid JSON and format it to visualize.');
  var raw = document.getElementById('jsonInput').value.trim();
  viz.innerHTML = vizStep([
    'Read raw JSON text',
    '↓',
    'JSON.parse() converts text into structured data',
    '↓',
    'JSON.stringify(data, null, 2) applies indentation',
    '↓',
    'Formatted output length: ' + document.getElementById('jsonOutput').value.length + ' characters'
  ]);
}

function vizUuidGenerator(viz) {
  if (!getResultEl()) return vizError(viz, 'Generate a UUID to visualize.');
  var uuid = document.getElementById('uuidResult').textContent;
  viz.innerHTML = vizStep([
    'Generate 16 random bytes',
    '↓',
    'Set version bits to 0100 (UUID v4)',
    '↓',
    'Set variant bits to 10xx',
    '↓',
    'Format as 8-4-4-4-12 hexadecimal groups',
    '↓',
    uuid
  ]);
}

function vizBase64(viz) {
  if (!getResultEl()) return vizError(viz, 'Encode or decode text to visualize.');
  var mode = document.getElementById('base64Mode').value;
  viz.innerHTML = vizStep([
    'Mode: ' + (mode === 'encode' ? 'Encode text to Base64' : 'Decode Base64 to text'),
    '↓',
    mode === 'encode' ? 'Convert text to UTF-8 bytes' : 'Read Base64 characters in groups of 4',
    '↓',
    mode === 'encode' ? 'Map every 3 bytes into 4 Base64 symbols' : 'Map symbols back into bytes',
    '↓',
    'Write decoded/encoded result'
  ]);
}

function vizPasswordGenerator(viz) {
  if (!getResultEl()) return vizError(viz, 'Generate a password to visualize.');
  var length = document.getElementById('passwordLength').value;
  viz.innerHTML = vizStep([
    'Select enabled character groups',
    '↓',
    'Build a character pool',
    '↓',
    'Pick ' + length + ' random characters',
    '↓',
    'Shuffle required characters into final password'
  ]);
}

function vizQrCode(viz) {
  if (!getResultEl()) return vizError(viz, 'Generate a QR code to visualize.');
  viz.innerHTML = vizStep([
    'Encode text in byte mode',
    '↓',
    'Add QR mode, length, data, and padding bits',
    '↓',
    'Calculate Reed-Solomon error correction',
    '↓',
    'Place data into the QR matrix with mask pattern 0',
    '↓',
    'Render modules as SVG squares'
  ]);
}

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function updateRecursionPlayground(toolId) {
  if (!getResultEl()) return;
  var treeEl = document.getElementById('eduRecursionTree');
  var returnsEl = document.getElementById('eduRecursionReturns');
  if (!treeEl || !returnsEl) return;

  if (toolId === 'factorial') {
    var n = parseInt(document.getElementById('factorialInput').value, 10);
    if (isNaN(n) || n < 0 || n > 12) {
      treeEl.textContent = 'Enter n between 0 and 12 for tree view.';
      returnsEl.textContent = '';
      return;
    }
    treeEl.textContent = buildFactorialTree(n);
    returnsEl.textContent = buildFactorialReturns(n);
  } else if (toolId === 'fibonacci') {
    var count = parseInt(document.getElementById('fibonacciInput').value, 10);
    treeEl.textContent = 'Fibonacci uses iteration in this tool.\nRecursive fib(' + Math.min(count - 1, 6) + ') call tree:\n' +
      buildFibTree(Math.min(count - 1, 6));
    returnsEl.textContent = buildFibReturns(Math.min(count - 1, 6));
  } else if (toolId === 'sum-of-digits') {
    var numStr = document.getElementById('sumDigitsInput').value.trim();
    if (!/^\d+$/.test(numStr)) return;
    treeEl.textContent = buildSumDigitsTree(parseInt(numStr, 10));
    returnsEl.textContent = buildSumDigitsReturns(parseInt(numStr, 10));
  } else if (toolId === 'reverse-string') {
    var str = document.getElementById('reverseInput').value;
    if (!str || str.length > 12) {
      treeEl.textContent = str ? 'String too long for tree (max 12 chars).' : 'Enter text first.';
      return;
    }
    treeEl.textContent = buildReverseStringTree(str);
    returnsEl.textContent = buildReverseStringReturns(str);
  } else if (toolId === 'recursion-visualizer') {
    var type = document.getElementById('recursionType').value;
    var rv = parseInt(document.getElementById('recursionInput').value, 10);
    if (isNaN(rv) || rv > 8) {
      treeEl.textContent = 'Enter n ≤ 8 for playground view.';
      return;
    }
    if (type === 'factorial') {
      treeEl.textContent = buildFactorialTree(rv);
      returnsEl.textContent = buildFactorialReturns(rv);
    } else {
      treeEl.textContent = buildFibTree(rv);
      returnsEl.textContent = buildFibReturns(rv);
    }
  }
}

function buildFactorialTree(n, depth) {
  depth = depth || 0;
  var pad = '   '.repeat(depth);
  var branch = depth === 0 ? '' : '└─ ';
  var line = pad + branch + 'factorial(' + n + ')';
  if (n <= 1) return line + '\n' + pad + '   → base case: return 1';
  return line + '\n' + buildFactorialTree(n - 1, depth + 1);
}

function buildFactorialReturns(n) {
  var lines = ['Return Path:', ''];
  var acc = 1;
  lines.push('1');
  for (var i = 2; i <= n; i++) {
    acc *= i;
    lines.push((acc / i) + ' × ' + i + ' = ' + acc);
  }
  return lines.join('\n');
}

function buildFibTree(n, depth) {
  depth = depth || 0;
  var pad = '   '.repeat(depth);
  var branch = depth === 0 ? '' : '└─ ';
  var line = pad + branch + 'fib(' + n + ')';
  if (n <= 1) return line + '\n' + pad + '   → return ' + n;
  return line + '\n' + buildFibTree(n - 1, depth + 1) + '\n' + buildFibTree(n - 2, depth + 1);
}

function buildFibReturns(n) {
  var memo = {};
  function fib(x) {
    if (x <= 1) return x;
    if (memo[x] !== undefined) return memo[x];
    memo[x] = fib(x - 1) + fib(x - 2);
    return memo[x];
  }
  var lines = ['Return Path (memoized):', ''];
  for (var i = 0; i <= n; i++) {
    if (i <= 1) lines.push('fib(' + i + ') = ' + i);
    else lines.push('fib(' + i + ') = fib(' + (i-1) + ') + fib(' + (i-2) + ') = ' + fib(i));
  }
  return lines.join('\n');
}

function buildSumDigitsTree(n, depth) {
  depth = depth || 0;
  var pad = '   '.repeat(depth);
  var branch = depth === 0 ? '' : '└─ ';
  var line = pad + branch + 'sumOfDigits(' + n + ')';
  if (n === 0) return line + '\n' + pad + '   → base case: return 0';
  return line + '\n' + buildSumDigitsTree(Math.floor(n / 10), depth + 1);
}

function buildSumDigitsReturns(n) {
  var lines = ['Return Path:', ''];
  var numStr = String(n);
  var sum = 0;
  for (var i = 0; i < numStr.length; i++) {
    sum += parseInt(numStr[i], 10);
    lines.push('Add digit ' + numStr[i] + ' → running sum = ' + sum);
  }
  lines.push('Final sum = ' + sum);
  return lines.join('\n');
}

function buildReverseStringTree(str, depth) {
  depth = depth || 0;
  var pad = '   '.repeat(depth);
  var branch = depth === 0 ? '' : '└─ ';
  var line = pad + branch + 'reverse("' + str + '")';
  if (str.length <= 1) return line + '\n' + pad + '   → return "' + str + '"';
  return line + '\n' + buildReverseStringTree(str.slice(1), depth + 1);
}

function buildReverseStringReturns(str) {
  var lines = ['Return Path:', ''];
  for (var i = str.length; i >= 1; i--) {
    lines.push('reverse("' + str.slice(0, i) + '") + "' + str[str.length - i] + '"');
  }
  lines.push('→ "' + str.split('').reverse().join('') + '"');
  return lines.join('\n');
}
