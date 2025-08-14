// 1. Print "Hello, World!"
export function printHello() {
    console.log("Hello, World!");
}

// 2. Add Two Numbers
function addTwoNumbers(n1, n2) {
    return n1 + n2;
}
console.log("Sum of Two Numbers:", addTwoNumbers(1,2)); 

// 3. Calculate Square Root
function calculateSquareRoot(n) {
    return Math.sqrt(n);
}
console.log("Square Root:", calculateSquareRoot(64)); 

// 4. Calculate the Area of a Triangle
function calculateTriangleArea(base, height) {
    return 0.5 * base * height;
}
console.log("Triangle Area:", calculateTriangleArea(5, 6)); 

// 5. Swap Two Variables
let a = 2, b = 3;
console.log("Before Swap: a =", a, "b =", b);
[a, b] = [b, a]; 
console.log("After Swap: a =", a, "b =", b);

// 6. Solve a Quadratic Equation
function solveQuadraticEquation(a, b, c) {
    let discriminant = b*b - 4*a*c;
    if (discriminant > 0) {
        let root1 = (-b + Math.sqrt(discriminant)) / (2*a);
        let root2 = (-b - Math.sqrt(discriminant)) / (2*a);
        return `Roots are ${root1} and ${root2}`;
    } else if (discriminant === 0) {
        let root = -b / (2*a);
        return `Root is ${root}`;
    } else {
        return "No real roots";
    }
}
console.log(solveQuadraticEquation(1,2,3)); 

// 7. Convert Kilometers to Miles
function kilometersToMiles(km) {
    return km * 0.621371;
}
console.log("10 km in miles:", kilometersToMiles(10)); 

// 8. Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
console.log("37°C in Fahrenheit:", celsiusToFahrenheit(37)); 

// 9. Generate a Random Number between 1 and 100
function getRandomNumber() {
    return Math.ceil(Math.random() * 100);
}
console.log("Random Number between 1 and 100:",getRandomNumber());

// 10. Check If a Number is Positive, Negative, or Zero
function checkNumber(n) {
    if (n > 0) {
        return "Positive";
    } else if (n < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}
console.log("-6 Number Sign is:",checkNumber(-6)); 