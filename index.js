
// LAB: JS Basic Algorithms

// Iteration 1: Names and Input

const hacker1 = "Bhavya";
const hacker2 = "John";

console.log("The driver's name is " + hacker1);
console.log("The navigator's name is " + hacker2);


// Iteration 2: Conditionals

if (hacker1.length > hacker2.length) {
  console.log("The driver has the longest name, it has " + hacker1.length + " characters.");
} else if (hacker2.length > hacker1.length) {
  console.log("It seems that the navigator has the longest name, it has " + hacker2.length + " characters.");
} else {
  console.log("Wow, you both have equally long names, " + hacker1.length + " characters!");
}


// Iteration 3: Loops

// 3.1 Driver's name in uppercase, separated by spaces

let driverName = "";

for (let i = 0; i < hacker1.length; i++) {
  driverName += hacker1[i].toUpperCase();

  if (i < hacker1.length - 1) {
    driverName += " ";
  }
}

console.log(driverName);


// 3.2 Navigator's name in reverse

let reversedName = "";

for (let i = hacker2.length - 1; i >= 0; i--) {
  reversedName += hacker2[i];
}

console.log(reversedName);


// 3.3 Compare names alphabetically

if (hacker1.toLowerCase() < hacker2.toLowerCase()) {
  console.log("The driver's name goes first.");
} else if (hacker2.toLowerCase() < hacker1.toLowerCase()) {
  console.log("Yo, the navigator goes first, definitely.");
} else {
  console.log("What?! You both have the same name?");
}


// BONUS 1: Word Counter

const longText = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Et quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Etiam sit amet tellus vitae justo consequat. Et magna aliqua, sed do eiusmod tempor incididunt ut labore.
`;

let wordCount = 0;
let etCount = 0;
let currentWord = "";

const lowerText = longText.toLowerCase();

for (let i = 0; i < lowerText.length; i++) {
  let character = lowerText[i];

  if (character >= "a" && character <= "z") {
    currentWord += character;
  } else {
    if (currentWord !== "") {
      wordCount++;

      if (currentWord === "et") {
        etCount++;
      }

      currentWord = "";
    }
  }
}

if (currentWord !== "") {
  wordCount++;

  if (currentWord === "et") {
    etCount++;
  }
}

console.log("Total number of words: " + wordCount);
console.log("The word 'et' appears " + etCount + " times.");


// BONUS 2: Palindrome Checker

const phraseToCheck = "A man, a plan, a canal, Panama!";

let cleanPhrase = "";

for (let i = 0; i < phraseToCheck.length; i++) {
  let character = phraseToCheck[i].toLowerCase();

  if (character >= "a" && character <= "z") {
    cleanPhrase += character;
  } else {
    continue;
  }
}

let isPalindrome = true;

for (let i = 0; i < cleanPhrase.length / 2; i++) {
  if (cleanPhrase[i] !== cleanPhrase[cleanPhrase.length - 1 - i]) {
    isPalindrome = false;
    break;
  }
}

if (isPalindrome) {
  console.log("'" + phraseToCheck + "' is a palindrome!");
} else {
  console.log("'" + phraseToCheck + "' is not a palindrome.");
}
