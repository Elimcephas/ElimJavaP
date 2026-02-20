// STRING MANIPULATION

// Reverse A String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// ARRAY FUNCTIONS

// Find Maximum Value
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum Value
function findMin(arr) {
  return Math.min(...arr);
}

// SUM of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter Array Based On Condition
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// Usage
filterArray([1, 2, 3, 4, 5], x => x > 3); // [4, 5]


// MATHEMATICAL FUNCTIONS

// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  const sequence = [];
  let a = 0, b = 1;
  for (let i = 1; i <= n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

// Usage
console.log(reverseString("hello"));      // "olleh"
console.log(countCharacters("hello"));     // 5
console.log(capitalizeWords("hello world")); // "Hello World"

console.log(findMax([3, 7, 1, 9]));       // 9
console.log(findMin([3, 7, 1, 9]));       // 1
console.log(sumArray([3, 7, 1, 9]));      // 20
console.log(filterArray([1,2,3,4], x => x % 2 === 0)); // [2, 4]

console.log(factorial(5));                // 120
console.log(isPrime(7));                  // true
console.log(fibonacci(6));                // [0, 1, 1, 2, 3, 5]
