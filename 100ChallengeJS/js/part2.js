// 11. Check If a Number is Odd or Even
function checkOddEven(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log("1 is:",checkOddEven(1)); 
console.log("2 is:",checkOddEven(2)); 

// 12. Find the Largest Among Three Numbers
function findLargest(a, b, c) {
    return Math.max(a, b, c);
}
console.log("Largest is:", findLargest(1,0,-6));

// 13. Check If a Number is Prime
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log("Is 7 prime?", isPrime(7)); 

// 14. Print All Prime Numbers in an Interval
function printPrimes(firstNumber, lastNumber) {
    for (let n = firstNumber; n <= lastNumber; n++) {
        if (n > 1) { 
            let isPrime = true;
            for (let i = 2; i <= Math.sqrt(n); i++) {
                if (n % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                console.log(n);
            }
        }
    }
}
printPrimes(1, 20);

// 15. Find the Factorial 
function factorial(n) {
    if (n < 0) return "Undefined for negative numbers";
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("Factorial of 5:", factorial(5)); 

// 16. Display the Multiplication Table
function multiplicationTable(n) {
    let table = "";
    for (let i = 1; i <= 10; i++) {
        table += `${n} x ${i} = ${n * i}\n`;
    }
    return table;
}
console.log("Multiplication Table for 9:\n" + multiplicationTable(9));

// 17. Print Fibonacci Sequence
function fibonacciSequence(n) {
    let a = 0, b = 1;
    for (let i = 1; i <= n; i++) {
        console.log(a);
        let next = a + b;
        a = b;
        b = next;
    }
}
console.log("Fibonacci Sequence for 4:");
fibonacciSequence(4);

// 18. Check Armstrong Number
function isArmstrongNumber(n) {
    let sum = 0;
    let temp = n;
    const digits = n.toString().length;

    while (temp > 0) {
        let digit = temp % 10;
        sum += Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }

    return sum === n;
}
console.log("153 Is Armstrong Number?",isArmstrongNumber(153)); 

// 19. Find Armstrong Numbers in an Interval
function findArmstrongInRange(start, end) {
    const armstrongNumbers = [];
    for (let i = start; i <= end; i++) {
        if (isArmstrongNumber(i)) {
            armstrongNumbers.push(i);
        }
    }
    return armstrongNumbers;
}
const start = 100;
const end = 700;
console.log(`Armstrong numbers between ${start} and ${end}:`, findArmstrongInRange(start, end));

// 20. Create a Simple Calculator
function calculator(a, b, operation) {
    switch (operation) {
        case "add":
            return a + b;
        case "subtract":
            return a - b;
        case "multiply":
            return a * b;
        case "divide":
            return b !== 0 ? a / b : "Error: Division by zero";
        default:
            return "Invalid operation";
    }
}
console.log("1 * 5 = ", calculator(1,5, "multiply"));