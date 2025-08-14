// 21. Find the Sum of Natural Numbers
function sumOfNaturalNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Sum Of Natural Number 10:",sumOfNaturalNumbers(10)); 

// 22. Check If Two Numbers Have Same Last Digit
function hasSameLastDigit(n1, n2) {
    return n1 % 10 === n2 % 10;
}
console.log("Do 37 and 87 have same last digit?", hasSameLastDigit(37, 87)); 

// 23. Find HCF (Greatest Common Divisor)
function findGCD(a, b) {
    if (b === 0) return a;
    return findGCD(b, a % b);
}
console.log("HCF of 11 and 88:", findGCD(11, 88)); 

// 24. Find LCM (Least Common Multiple)
function findLCM(a, b) {
    return Math.abs(a * b) / findGCD(a, b);
}
console.log("LCM of 11 and 88:", findLCM(11, 88));

// 25. Find the Factors of a Number
function findFactors(n) {
    const factors = [];
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            factors.push(i);
        }
    }
    return factors;
}
console.log("Factors of 21:", findFactors(21)); 

// 26. Find Sum of Natural Numbers Using Recursion
function sumNaturalRecursive(n) {
    if (n <= 1) return n;
    return n + sumNaturalRecursive(n - 1);
}
console.log("Sum of first 10 natural numbers:", sumNaturalRecursive(10)); 

// 27. Guess a Random Number (Simple Simulation)
function guessNumber(numberGuess) {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    if (numberGuess === randomNumber) {
        return `Correct`;
    } else {
        return `Wrong, the number is ${randomNumber} but the correct number is ${numberGuess}`;
    }
}
console.log(guessNumber(0)); 

// 28. Shuffle Deck of Cards
function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}

const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const deck = [];

for (let suit of suits) {
    for (let value of values) {
        deck.push(`${value} of ${suit}`);
    }
}
const shuffledDeck = shuffleDeck(deck);
console.log("Shuffled Deck:", shuffledDeck);

// 29. Display Fibonacci Sequence Using Recursion
function fibonacciSequenceRecursive(n, a = 0, b = 1) {
    if (n === 0) return;
    console.log(a);
    fibonacciSequenceRecursive(n - 1, b, a + b);
}
console.log("Fibonacci Sequence for 4:");
fibonacciSequenceRecursive(4);

// 30. Find Factorial of a Number Using Recursion
function factorialRecursive(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
}
console.log("Factorial of 5:", factorialRecursive(5)); 
