'use strict';

var RECURSION_TOOLS = [
  'factorial',
  'fibonacci',
  'sum-of-digits',
  'reverse-string',
  'recursion-visualizer'
];

var EDUCATION_DATA = {
  'bmi-calculator': {
    code: 'function calculateBMI(heightCm, weightKg) {\n  const heightM = heightCm / 100;\n  const bmi = weightKg / (heightM * heightM);\n  return bmi.toFixed(2);\n}',
    learning: {
      whatIsIt: 'Body Mass Index (BMI) is a simple numeric measure that estimates whether a person\'s weight is healthy relative to their height. It is widely used in health screening as a quick reference point.',
      howItWorks: 'Your height is converted from centimeters to meters. Weight in kilograms is divided by height in meters squared. The result is compared against standard BMI ranges to classify underweight, normal, overweight, or obese.',
      formula: 'BMI = Weight (kg) ÷ Height (m)²',
      examples: ['Height 175 cm, Weight 70 kg → BMI ≈ 22.86 (Normal)', 'Height 160 cm, Weight 90 kg → BMI ≈ 35.16 (Obese)'],
      realWorld: 'Used in fitness apps, hospital EMR systems, insurance risk models, wearable health dashboards, and public health analytics to track population wellness trends.',
      whyImportant: 'BMI is one of the first metrics students encounter that combines unit conversion, exponentiation, and conditional classification — core skills in any programming career.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1) — only a few numeric variables are stored.'
    }
  },
  'average-calculator': {
    code: 'function calculateAverage(numbers) {\n  const sum = numbers.reduce((acc, n) => acc + n, 0);\n  return (sum / numbers.length).toFixed(2);\n}',
    learning: {
      whatIsIt: 'An average (mean) represents the central value of a dataset by dividing the total sum of all values by how many values exist.',
      howItWorks: 'Parse the input into an array of numbers, add them together using reduce, then divide the sum by the count of numbers to get the mean.',
      formula: 'Average = (x₁ + x₂ + … + xₙ) ÷ n',
      examples: ['(10 + 20 + 30) ÷ 3 = 20', '(5 + 8 + 12 + 15) ÷ 4 = 10'],
      realWorld: 'Used in grade calculators, stock price analysis, game score leaderboards, sensor averaging in IoT, and machine learning feature normalization.',
      whyImportant: 'Averaging teaches array processing, aggregation, and statistical thinking — foundational for data science and backend development.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — stores the parsed number array.'
    }
  },
  'percentage-calculator': {
    code: 'function calculatePercentage(value, percent) {\n  return (value * percent) / 100;\n}',
    learning: {
      whatIsIt: 'A percentage expresses a proportion out of 100. Calculating X% of a value tells you what fraction of the whole that percentage represents.',
      howItWorks: 'Multiply the base value by the percentage number, then divide by 100 to convert from percentage form to the actual amount.',
      formula: 'Result = (Value × Percentage) ÷ 100',
      examples: ['15% of 200 = 30', '7.5% of 1000 = 75'],
      realWorld: 'Used in discount engines, tax calculators, tip apps, interest rate computations in finance, A/B test conversion rates, and commission systems.',
      whyImportant: 'Percentage math appears in nearly every business application — e-commerce, payroll, analytics dashboards, and reporting tools all depend on it.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1)'
    }
  },
  'age-calculator': {
    code: 'function calculateAge(birthDate) {\n  const birth = new Date(birthDate);\n  const today = new Date();\n  let years = today.getFullYear() - birth.getFullYear();\n  let months = today.getMonth() - birth.getMonth();\n  let days = today.getDate() - birth.getDate();\n  // Adjust for negative days/months...\n  return { years, months, days };\n}',
    learning: {
      whatIsIt: 'An age calculator determines the exact time elapsed since a person\'s date of birth, expressed in years, months, and days.',
      howItWorks: 'Two Date objects are created — one for birth and one for today. Year, month, and day differences are computed, then adjusted when day or month values go negative due to calendar boundaries.',
      formula: 'Age = Today − Date of Birth (with calendar-aware borrowing)',
      examples: ['Born 2000-06-15 → age computed to today\'s date', 'Handles leap years and month length differences automatically'],
      realWorld: 'Used in identity verification systems, age-gated content platforms, insurance premium calculators, HR onboarding portals, and gaming age restrictions.',
      whyImportant: 'Date arithmetic is notoriously tricky — mastering it prepares developers for scheduling systems, timestamps, and timezone-aware applications.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1)'
    }
  },
  'scientific-calculator': {
    code: 'function evaluateExpression(expr) {\n  const sanitized = expr\n    .replace(/×/g, "*")\n    .replace(/÷/g, "/")\n    .replace(/√\\(([^)]+)\\)/g, "Math.sqrt($1)")\n    .replace(/(\\d+)\\^(\\d+)/g, "Math.pow($1,$2)");\n  return Function(\'"use strict"; return (\' + sanitized + \')\')();\n}',
    learning: {
      whatIsIt: 'A scientific calculator evaluates mathematical expressions including basic arithmetic, powers, and square roots using standard operator precedence.',
      howItWorks: 'User input is sanitized by replacing display symbols with JavaScript operators. The expression is evaluated using a controlled Function constructor after validation to prevent unsafe code execution.',
      formula: 'Depends on expression — supports +, −, ×, ÷, x^y, √()',
      examples: ['2 + 3 × 4 = 14', '√(16) = 4', '2^10 = 1024'],
      realWorld: 'Expression parsers power spreadsheet engines (Excel, Google Sheets), CAD software, physics simulations, compiler constant folding, and calculator widgets in OS desktops.',
      whyImportant: 'Building a calculator teaches parsing, input validation, security considerations, and operator precedence — skills critical for any expression-based system.',
      timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — proportional to expression length.'
    }
  },
  'palindrome-checker': {
    code: 'function isPalindrome(text) {\n  const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");\n  const reversed = normalized.split("").reverse().join("");\n  return normalized === reversed;\n}',
    learning: {
      whatIsIt: 'A palindrome reads the same forwards and backwards. This tool checks whether input text is a palindrome after normalizing case and removing non-alphanumeric characters.',
      howItWorks: 'The input is lowercased and stripped of punctuation. The string is reversed character by character and compared to the original normalized form.',
      formula: 'Palindrome if normalize(text) === reverse(normalize(text))',
      examples: ['"madam" → Palindrome', '"racecar" → Palindrome', '"hello" → Not a Palindrome'],
      realWorld: 'Palindrome detection appears in DNA sequence analysis (bioinformatics), string processing in compilers, puzzle games, data validation in symmetric ID systems, and cybersecurity pattern matching.',
      whyImportant: 'Palindrome checking is a classic introduction to string manipulation, normalization, and two-pointer techniques used throughout software engineering.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — stores normalized and reversed strings.'
    }
  },
  'armstrong-number': {
    code: 'function isArmstrong(numStr) {\n  const power = numStr.length;\n  let sum = 0;\n  for (const digit of numStr) {\n    sum += Math.pow(parseInt(digit), power);\n  }\n  return sum === parseInt(numStr);\n}',
    learning: {
      whatIsIt: 'An Armstrong number (Narcissistic number) equals the sum of its own digits each raised to the power of the total number of digits. Example: 153 = 1³ + 5³ + 3³.',
      howItWorks: 'Count the digits to determine the exponent. Loop through each digit, raise it to that power, accumulate the sum, and compare against the original number.',
      formula: 'n = d₁^k + d₂^k + … + dₖ^k where k = number of digits',
      examples: ['153 → 1³+5³+3³ = 153 ✓', '9474 → 9⁴+4⁴+7⁴+4⁴ = 9474 ✓', '123 → Not Armstrong'],
      realWorld: 'Used in number theory research, mathematical puzzle generators, cryptography education, competitive programming challenges, and algorithm verification exercises.',
      whyImportant: 'Armstrong checking combines loops, exponentiation, and digit extraction — patterns reused in checksum algorithms and numeric validation.',
      timeComplexity: { best: 'O(d)', average: 'O(d)', worst: 'O(d)' },
      spaceComplexity: 'O(1) — d = number of digits.'
    }
  },
  'prime-checker': {
    code: 'function isPrime(num) {\n  if (num < 2) return false;\n  for (let i = 2; i <= Math.sqrt(num); i++) {\n    if (num % i === 0) return false;\n  }\n  return true;\n}',
    learning: {
      whatIsIt: 'A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. This tool tests primality efficiently.',
      howItWorks: 'Numbers below 2 are rejected. For larger numbers, trial division checks all potential factors from 2 up to the square root of n — if any divide evenly, the number is composite.',
      formula: 'Prime if ∀ i ∈ [2, √n]: n mod i ≠ 0',
      examples: ['17 → Prime', '15 → Not Prime (3 × 5)', '2 → Prime'],
      realWorld: 'Prime numbers underpin RSA encryption, hash table sizing, random number generation, blockchain cryptography, and distributed systems leader election algorithms.',
      whyImportant: 'Primality testing is a gateway to understanding optimization (checking only to √n), loops, and the mathematical foundations of modern cybersecurity.',
      timeComplexity: { best: 'O(1)', average: 'O(√n)', worst: 'O(√n)' },
      spaceComplexity: 'O(1)'
    }
  },
  'odd-even': {
    code: 'function checkOddEven(num) {\n  return num % 2 === 0 ? "Even" : "Odd";\n}',
    learning: {
      whatIsIt: 'Every integer is either even (divisible by 2 with no remainder) or odd (leaves remainder 1 when divided by 2). This is one of the most fundamental number classifications.',
      howItWorks: 'The modulo operator (%) returns the remainder of division. If num % 2 equals 0, the number is even; otherwise it is odd.',
      formula: 'Even if n mod 2 = 0, else Odd',
      examples: ['42 → Even', '7 → Odd', '0 → Even'],
      realWorld: 'Parity checks appear in checksum validation, RAID striping, load balancer routing, game turn systems, binary bit manipulation, and hash bucket indexing.',
      whyImportant: 'Modulo arithmetic is essential for array indexing, circular buffers, scheduling algorithms, and low-level systems programming.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1)'
    }
  },
  'positive-negative': {
    code: 'function classifyNumber(num) {\n  if (num > 0) return "Positive";\n  if (num < 0) return "Negative";\n  return "Zero";\n}',
    learning: {
      whatIsIt: 'Real numbers are classified as positive (greater than zero), negative (less than zero), or zero. This is a basic conditional branching exercise.',
      howItWorks: 'Compare the input against zero using greater-than and less-than operators. Return the appropriate classification based on which condition is true.',
      formula: 'sign(n) → { positive if n > 0, negative if n < 0, zero if n = 0 }',
      examples: ['5 → Positive', '-3 → Negative', '0 → Zero'],
      realWorld: 'Sign classification is used in financial ledgers (debit/credit), physics simulations (direction vectors), game physics (velocity direction), and error state detection.',
      whyImportant: 'Conditional logic is the backbone of every program — this simple tool demonstrates if/else branching that scales to complex decision trees.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1)'
    }
  },
  'leap-year': {
    code: 'function isLeapYear(year) {\n  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);\n}',
    learning: {
      whatIsIt: 'A leap year has 366 days instead of 365, with an extra day in February. The Gregorian calendar uses specific divisibility rules to keep calendars aligned with Earth\'s orbit.',
      howItWorks: 'A year is a leap year if divisible by 4, except century years must also be divisible by 400. So 2000 is a leap year, but 1900 is not.',
      formula: 'Leap if (year mod 4 = 0 AND year mod 100 ≠ 0) OR (year mod 400 = 0)',
      examples: ['2024 → Leap Year', '1900 → Not Leap Year', '2000 → Leap Year'],
      realWorld: 'Leap year logic is embedded in every calendar library, scheduling system, payroll engine, date picker component, and timezone-aware backend service.',
      whyImportant: 'This classic interview question teaches compound boolean logic and edge-case handling — skills needed whenever business rules have exceptions.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1)'
    }
  },
  'factorial': {
    code: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
    learning: {
      whatIsIt: 'Factorial (n!) is the product of all positive integers from 1 to n. It grows extremely fast and is fundamental in combinatorics and probability.',
      howItWorks: 'Using recursion, factorial(n) returns n multiplied by factorial(n-1) until reaching the base case factorial(1) = 1. Each call waits for the next to return before computing.',
      formula: 'n! = n × (n−1) × (n−2) × … × 1',
      examples: ['5! = 5 × 4 × 3 × 2 × 1 = 120', '0! = 1 (by definition)'],
      realWorld: 'Factorials power permutation calculations in password cracking estimates, statistical models, queueing theory, algorithm complexity analysis, and AI search space sizing.',
      whyImportant: 'Factorial is the canonical example for teaching recursion, base cases, and call stacks — concepts that appear in tree traversals, DOM parsing, and AI algorithms.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — recursion call stack depth.'
    }
  },
  'fibonacci': {
    code: 'function fibonacci(count) {\n  const seq = [];\n  for (let i = 0; i < count; i++) {\n    if (i < 2) seq.push(i);\n    else seq.push(seq[i-1] + seq[i-2]);\n  }\n  return seq;\n}',
    learning: {
      whatIsIt: 'The Fibonacci sequence starts with 0 and 1, and each subsequent number is the sum of the two preceding ones. It appears throughout nature, art, and computer science.',
      howItWorks: 'Iteratively build the sequence: for each index, if it\'s 0 or 1 use the index value, otherwise add the previous two sequence elements.',
      formula: 'F(n) = F(n−1) + F(n−2), where F(0)=0, F(1)=1',
      examples: ['First 7 terms: 0, 1, 1, 2, 3, 5, 8', 'F(10) = 55'],
      realWorld: 'Fibonacci appears in financial technical analysis, nature growth models, algorithm design (Fibonacci heap), memory management, and golden-ratio UI layouts.',
      whyImportant: 'Fibonacci teaches dynamic programming, memoization opportunities, and recursive vs iterative trade-offs — central themes in algorithm design courses.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — stores the sequence array.'
    }
  },
  'recursion-visualizer': {
    code: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\n\nfunction fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}',
    learning: {
      whatIsIt: 'Recursion is a technique where a function calls itself to solve smaller subproblems. This tool visualizes the call stack for factorial and fibonacci in real time.',
      howItWorks: 'Each recursive call creates a new stack frame. Base cases stop the chain. Results bubble back up the call stack, combining partial results at each level.',
      formula: 'Factorial: n! = n × (n−1)!  |  Fibonacci: F(n) = F(n−1) + F(n−2)',
      examples: ['factorial(4) makes 4 nested calls before returning', 'fibonacci(5) creates a tree of overlapping subcalls'],
      realWorld: 'Recursion models file system traversal, JSON/XML parsing, DOM tree walking, chess engines (minimax), compiler AST processing, and divide-and-conquer algorithms like merge sort.',
      whyImportant: 'Understanding the call stack prevents stack overflow bugs and builds intuition for tree-based algorithms used in AI, databases, and language tooling.',
      timeComplexity: { best: 'O(n) factorial / O(2ⁿ) naive fib', average: 'Same', worst: 'Same' },
      spaceComplexity: 'O(n) call stack for factorial; O(n) for naive fibonacci depth.'
    }
  },
  'reverse-string': {
    code: 'function reverseString(str) {\n  if (str === "") return "";\n  return reverseString(str.slice(1)) + str[0];\n}',
    learning: {
      whatIsIt: 'String reversal rearranges characters so the last character becomes first. It can be done iteratively or recursively by combining the first character after reversing the rest.',
      howItWorks: 'Recursively: base case is empty string. Otherwise, reverse everything after the first character, then append the first character at the end.',
      formula: 'reverse(s) = reverse(s[1..]) + s[0]',
      examples: ['"AlgoVerse" → "baLcigoL"', '"abc" → "cba"'],
      realWorld: 'String reversal is used in palindrome detection, Unicode processing, bioinformatics (reverse complement DNA), data pipeline transformations, and interview preparation.',
      whyImportant: 'String manipulation is among the most common programming tasks — mastering reversal builds confidence for parsing, encoding, and text processing pipelines.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — recursive call stack or new string storage.'
    }
  },
  'sum-of-digits': {
    code: 'function sumOfDigits(n) {\n  if (n === 0) return 0;\n  return (n % 10) + sumOfDigits(Math.floor(n / 10));\n}',
    learning: {
      whatIsIt: 'The sum of digits adds every individual digit of a number together. For example, the sum of digits in 12345 is 1+2+3+4+5 = 15.',
      howItWorks: 'Extract the last digit using modulo 10, then recursively process the remaining number (integer division by 10) until no digits remain.',
      formula: 'sum(n) = (n mod 10) + sum(⌊n / 10⌋)',
      examples: ['12345 → 15', '999 → 27', '7 → 7'],
      realWorld: 'Digit sum algorithms appear in Luhn checksum validation (credit cards), ISBN verification, hash functions, digital root calculations, and number theory problems.',
      whyImportant: 'Digit extraction using modulo and division is a fundamental pattern for parsing numeric data, validating identifiers, and building checksum systems.',
      timeComplexity: { best: 'O(d)', average: 'O(d)', worst: 'O(d)' },
      spaceComplexity: 'O(d) — d = number of digits (recursive stack).'
    }
  },
  'word-counter': {
    code: 'function countWords(text) {\n  const trimmed = text.trim();\n  if (!trimmed) return { words: 0, chars: 0 };\n  const words = trimmed.split(/\\s+/).length;\n  return { words, chars: text.length };\n}',
    learning: {
      whatIsIt: 'Word counting determines how many words and characters exist in a block of text. Words are typically separated by whitespace.',
      howItWorks: 'Trim leading/trailing whitespace, split on one-or-more whitespace characters using a regex, and count the resulting array length. Character count uses string length.',
      formula: 'Words = split(text, whitespace).length  |  Chars = text.length',
      examples: ['"Hello world" → 2 words, 11 chars', '"  spaced   out  " → 2 words'],
      realWorld: 'Word counters power essay editors, SEO content tools, social media character limits, NLP preprocessing pipelines, and document management systems.',
      whyImportant: 'Text parsing with regex and string methods is essential for content platforms, search indexing, chat applications, and data cleaning workflows.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — split creates a words array.'
    }
  },
  'string-reverser': {
    code: 'function reverseString(text) {\n  return text.split("").reverse().join("");\n}',
    learning: {
      whatIsIt: 'A string reverser flips the order of all characters in a string, making the last character first and the first character last.',
      howItWorks: 'Split the string into an array of characters, reverse the array in place, then join the characters back into a single string.',
      formula: 'reverse(s) = join(reverse(split(s)))',
      examples: ['"Hello" → "olleH"', '"12345" → "54321"'],
      realWorld: 'Used in text transformation pipelines, encoding exercises, mirror text effects in UI, data obfuscation tutorials, and as a building block for palindrome checks.',
      whyImportant: 'Array methods on strings (split, reverse, join) are idiomatic JavaScript patterns used constantly in frontend and backend string processing.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — character array storage.'
    }
  },
  'vowel-counter': {
    code: 'function countVowels(text) {\n  const matches = text.match(/[aeiouAEIOU]/g);\n  return matches ? matches.length : 0;\n}',
    learning: {
      whatIsIt: 'Vowel counting scans text for the letters a, e, i, o, u (case-insensitive) and totals how many appear. Useful for linguistic and text analysis tasks.',
      howItWorks: 'A regular expression matching any vowel character is applied globally to the string. The match array length gives the total vowel count.',
      formula: 'Count = |{ c ∈ text : c ∈ {a,e,i,o,u} }|',
      examples: ['"Hello World" → 3 vowels (e, o, o)', '"Rhythm" → 0 vowels'],
      realWorld: 'Vowel analysis appears in NLP tokenization, poetry generators, speech synthesis preprocessing, language learning apps, and text-based game mechanics.',
      whyImportant: 'Regular expressions are a universal tool for pattern matching in validation, search, log parsing, and data extraction across all programming domains.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(k) — k = number of vowel matches.'
    }
  },
  'character-frequency': {
    code: 'function charFrequency(text) {\n  const freq = {};\n  for (const ch of text) {\n    freq[ch] = (freq[ch] || 0) + 1;\n  }\n  return freq;\n}',
    learning: {
      whatIsIt: 'Character frequency analysis counts how many times each unique character appears in a string, revealing patterns and distributions in text data.',
      howItWorks: 'Iterate through each character in the string. Use an object (hash map) to increment the count for each character key as it is encountered.',
      formula: 'freq(c) = count of c in text, for all unique c',
      examples: ['"hello" → h:1, e:1, l:2, o:1', '"aaa" → a:3'],
      realWorld: 'Frequency maps power spell checkers, compression algorithms (Huffman coding), cryptanalysis, log analysis dashboards, and natural language processing feature extraction.',
      whyImportant: 'Hash map frequency counting is one of the most reusable algorithm patterns — appearing in caching, counting sort, anagram detection, and database aggregation.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(k) — k = number of unique characters.'
    }
  },
  'json-formatter': {
    code: {
      html: '<textarea id="jsonInput" placeholder="Paste JSON here"></textarea>\n<button class="btn-primary" id="formatJsonBtn">Format JSON</button>\n<textarea id="jsonOutput" readonly></textarea>',
      css: '.output-textarea {\n  min-height: 170px;\n  font-family: var(--mono);\n}\n\n.button-row {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}',
      javascript: 'function formatJson(raw) {\n  const parsed = JSON.parse(raw);\n  return JSON.stringify(parsed, null, 2);\n}'
    },
    learning: {
      whatIsIt: 'A JSON formatter validates raw JSON text and rewrites it with consistent indentation so nested objects and arrays are easier to inspect.',
      howItWorks: 'The text is parsed with JSON.parse. If parsing succeeds, JSON.stringify rebuilds the same data with a two-space indentation level. Invalid JSON throws an error.',
      formula: 'formatted = JSON.stringify(JSON.parse(input), null, 2)',
      examples: ['{"name":"AlgoVerse","tools":25} → neatly indented object', '[1,2,{"x":true}] → formatted array'],
      realWorld: 'Used in API debugging, backend logs, configuration files, webhook testing, browser devtools, and database document inspection.',
      whyImportant: 'Readable JSON makes integration bugs easier to find and teaches developers the difference between text data and parsed structured data.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — parsed data and formatted output scale with input size.'
    }
  },
  'uuid-generator': {
    code: {
      html: '<button class="btn-primary" id="generateUuidBtn">Generate UUID</button>\n<div class="tool-result" id="uuidResult"></div>',
      css: '.tool-result {\n  font-family: var(--mono);\n  word-break: break-all;\n}',
      javascript: 'function generateUuidV4() {\n  return crypto.randomUUID ? crypto.randomUUID() : fallbackUuidV4();\n}'
    },
    learning: {
      whatIsIt: 'A UUID is a 128-bit identifier designed to be globally unique. Version 4 UUIDs are generated mostly from random bytes.',
      howItWorks: 'The browser crypto API creates random values. UUID version and variant bits are set, then the bytes are formatted into hexadecimal groups.',
      formula: 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx',
      examples: ['550e8400-e29b-41d4-a716-446655440000', 'Used as database IDs, request IDs, and file IDs'],
      realWorld: 'Used in distributed databases, API tracing, upload systems, analytics events, session correlation, and offline-first apps.',
      whyImportant: 'UUIDs let systems create identifiers independently without asking a central server for the next number.',
      timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      spaceComplexity: 'O(1) — a fixed 36-character ID is produced.'
    }
  },
  'base64-encoder-decoder': {
    code: {
      html: '<select id="base64Mode"><option value="encode">Encode</option><option value="decode">Decode</option></select>\n<textarea id="base64Input"></textarea>\n<button class="btn-primary" id="base64Btn">Convert</button>',
      css: 'textarea {\n  min-height: 130px;\n  resize: vertical;\n}',
      javascript: 'function encodeBase64(text) {\n  return btoa(unescape(encodeURIComponent(text)));\n}\n\nfunction decodeBase64(text) {\n  return decodeURIComponent(escape(atob(text)));\n}'
    },
    learning: {
      whatIsIt: 'Base64 is an encoding format that represents binary data as safe printable text using 64 characters.',
      howItWorks: 'Encoding maps groups of three bytes into four Base64 characters. Decoding reverses that mapping back into bytes and text.',
      formula: '3 bytes = 24 bits = 4 Base64 symbols',
      examples: ['Hello → SGVsbG8=', 'AlgoVerse → QWxnb1ZlcnNl'],
      realWorld: 'Used in data URLs, email attachments, JWT sections, API payloads, Basic Auth headers, and embedding small assets in HTML/CSS.',
      whyImportant: 'Base64 helps developers understand the boundary between binary data, transport-safe text, and character encoding.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — encoded output is roughly 4/3 the input size.'
    }
  },
  'password-generator': {
    code: {
      html: '<input type="range" id="passwordLength" min="8" max="32" value="16" />\n<button class="btn-primary" id="generatePasswordBtn">Generate Password</button>\n<div class="tool-result" id="passwordResult"></div>',
      css: 'input[type="range"] {\n  width: 100%;\n  accent-color: var(--purple);\n}',
      javascript: 'function generatePassword(length, pool) {\n  let password = "";\n  for (let i = 0; i < length; i++) {\n    password += pool[crypto.getRandomValues(new Uint32Array(1))[0] % pool.length];\n  }\n  return password;\n}'
    },
    learning: {
      whatIsIt: 'A password generator creates random credentials from selected character groups such as uppercase, lowercase, numbers, and symbols.',
      howItWorks: 'The enabled character groups form a pool. Cryptographically strong random values select characters until the requested length is reached.',
      formula: 'Possible passwords ≈ poolSize^length',
      examples: ['16 characters with letters, numbers, symbols gives a very large search space', 'Useful for account signups and secret rotation'],
      realWorld: 'Used in password managers, admin dashboards, onboarding tools, temporary credential systems, and security training.',
      whyImportant: 'Strong random passwords reduce reuse and guessing risks, which are common causes of account compromise.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(n) — stores the generated password.'
    }
  },
  'qr-code-generator': {
    code: {
      html: '<textarea id="qrInput" placeholder="Text or URL"></textarea>\n<button class="btn-primary" id="generateQrBtn">Generate QR Code</button>\n<div class="tool-result qr-output" id="qrResult"></div>',
      css: '.qr-output {\n  justify-content: center;\n  min-height: 220px;\n}\n\n.qr-output svg {\n  background: white;\n  border-radius: 8px;\n}',
      javascript: 'function generateQr(text) {\n  const matrix = buildQrVersionOne(text);\n  return renderQrSvg(matrix, 6);\n}'
    },
    learning: {
      whatIsIt: 'A QR code is a two-dimensional barcode that stores text or URLs in a square grid of dark and light modules.',
      howItWorks: 'Text is encoded into byte-mode data, padded to QR capacity, protected with Reed-Solomon error correction, placed into a module matrix, masked, and rendered as SVG.',
      formula: 'Data bits + error correction bits → masked QR matrix',
      examples: ['A website URL can open directly when scanned', 'Short text can be shared without typing'],
      realWorld: 'Used for payments, event tickets, Wi-Fi sharing, product packaging, restaurant menus, login flows, and inventory labels.',
      whyImportant: 'QR generation combines encoding, finite-field error correction, matrix placement, and visual rendering in one practical developer tool.',
      timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      spaceComplexity: 'O(1) for this Version 1 implementation — the matrix size is fixed at 21×21.'
    }
  }
};
