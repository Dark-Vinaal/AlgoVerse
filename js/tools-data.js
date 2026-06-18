const TOOLS_DATA = [
  { name: 'BMI Calculator', href: 'tools/bmi-calculator.html', category: 'mathematical', icon: '⚖' },
  { name: 'Average Calculator', href: 'tools/average-calculator.html', category: 'mathematical', icon: '∑' },
  { name: 'Percentage Calculator', href: 'tools/percentage-calculator.html', category: 'mathematical', icon: '%' },
  { name: 'Age Calculator', href: 'tools/age-calculator.html', category: 'mathematical', icon: '🎂' },
  { name: 'Scientific Calculator', href: 'tools/scientific-calculator.html', category: 'mathematical', icon: '🔬' },
  { name: 'Palindrome Checker', href: 'tools/palindrome-checker.html', category: 'number-logic', icon: '↔' },
  { name: 'Armstrong Number', href: 'tools/armstrong-number.html', category: 'number-logic', icon: '💪' },
  { name: 'Prime Number Checker', href: 'tools/prime-checker.html', category: 'number-logic', icon: '🔢' },
  { name: 'Odd / Even', href: 'tools/odd-even.html', category: 'number-logic', icon: '½' },
  { name: 'Positive / Negative', href: 'tools/positive-negative.html', category: 'number-logic', icon: '±' },
  { name: 'Leap Year Checker', href: 'tools/leap-year.html', category: 'number-logic', icon: '📅' },
  { name: 'Factorial', href: 'tools/factorial.html', category: 'recursion', icon: '!' },
  { name: 'Fibonacci', href: 'tools/fibonacci.html', category: 'recursion', icon: 'φ' },
  { name: 'Recursion Visualizer', href: 'tools/recursion-visualizer.html', category: 'recursion', icon: '🌳' },
  { name: 'Reverse String', href: 'tools/reverse-string.html', category: 'recursion', icon: '⟲' },
  { name: 'Sum of Digits', href: 'tools/sum-of-digits.html', category: 'recursion', icon: '⊕' },
  { name: 'Word Counter', href: 'tools/word-counter.html', category: 'string', icon: '📝' },
  { name: 'String Reverser', href: 'tools/string-reverser.html', category: 'string', icon: '⇄' },
  { name: 'Vowel Counter', href: 'tools/vowel-counter.html', category: 'string', icon: '♪' },
  { name: 'Character Frequency', href: 'tools/character-frequency.html', category: 'string', icon: '📊' },
  { name: 'JSON Formatter', href: 'tools/json-formatter.html', category: 'developer', icon: '{}' },
  { name: 'UUID Generator', href: 'tools/uuid-generator.html', category: 'developer', icon: 'ID' },
  { name: 'Password Generator', href: 'tools/password-generator.html', category: 'developer', icon: '🔐' },
  { name: 'Base64 Encoder / Decoder', href: 'tools/base64-encoder-decoder.html', category: 'developer', icon: '64' },
  { name: 'QR Code Generator', href: 'tools/qr-code-generator.html', category: 'developer', icon: '▦' }
];

const CATEGORIES_DATA = [
  {
    id: 'mathematical',
    name: 'Mathematical Utilities',
    description: 'Precision calculators for everyday and scientific math.',
    href: 'categories/mathematical.html',
    icon: '∑',
    gradient: 'purple'
  },
  {
    id: 'number-logic',
    name: 'Number Logic Programs',
    description: 'Validate numbers with classic logic patterns.',
    href: 'categories/number-logic.html',
    icon: '🔢',
    gradient: 'cyan'
  },
  {
    id: 'recursion',
    name: 'Recursion & Algorithms',
    description: 'Explore recursive patterns and algorithmic thinking.',
    href: 'categories/recursion.html',
    icon: '🌳',
    gradient: 'pink'
  },
  {
    id: 'string',
    name: 'String Utilities',
    description: 'Analyze, transform, and inspect text with ease.',
    href: 'categories/string.html',
    icon: '✦',
    gradient: 'blue'
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    description: 'Format data, generate IDs, encode text, and create secure assets.',
    href: 'categories/developer-tools.html',
    icon: '</>',
    gradient: 'purple'
  }
];

function getToolsByCategory(categoryId) {
  return TOOLS_DATA.filter(function (tool) {
    return tool.category === categoryId;
  });
}

function resolveHref(basePath, href) {
  return basePath ? basePath + href : href;
}
