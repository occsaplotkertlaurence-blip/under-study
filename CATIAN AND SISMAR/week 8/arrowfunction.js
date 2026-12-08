// Subtracts b from a. If b is not given, it defaults to 0
const subtract = (a, b = 0) => {
    return a - b;
};

// Multiplies a and b. If b is 0, it stops early and returns null
const multiply = (a, b) => {
    if (b === 0) {
        return null; // guard clause: exit early before multiplying
    }

    return a * b;
};


// DEFAULT PARAMETER
// b is given, so 60 - 7 = 53
console.log(subtract(60, 7));      // 53
// b is missing, so it uses the default 0, and 60 - 0 = 60
console.log(subtract(60));         // 60


// GUARD CLAUSE
// b is not 0, so it multiplies normally
console.log(multiply(60, 3));      // 180
// b is 0, so the guard returns null
console.log(multiply(60, 0));      // null


// STRING FUNCTION
// Reverses the letters of a word so it reads backwards

const reverseText = (text) => {
  // guard clause: if text is empty or not a string, return null
  if (typeof text !== 'string' || text === '') {
    return null;
  }

  // reversing the letters. For example "kert"
  // split('') breaks it into letters ("k", "e", "r", "t")
  // reverse() flips the order, then join('') puts them back together
  return text.split('').reverse().join('');
};

console.log(reverseText('edrian')); // nairde
console.log(reverseText(''));       // null
console.log(reverseText(123));      // null


// DATA PROCESSING
const findHighest = (numbers) => {
  // guard clause: if numbers is not an array or is empty, return null
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return null;
  }

  // Start with the first number, this is the highest so far
  let highest = numbers[0];

  // Go through the numbers one by one
  for (const num of numbers) {
    // If the current number is bigger, it becomes the new highest
    if (num > highest) highest = num;
  }

  // After the loop, give back the highest number
  return highest;
};

console.log(findHighest([20, 40, 60])); // 60
console.log(findHighest([]));           // null
console.log(findHighest('hello'));      // null