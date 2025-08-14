// 81. Perform Intersection Between Two Arrays
function intersectArrays(arr1, arr2) {
    return arr1.filter(item => arr2.includes(item));
}
const a1 = [1, 2, 3, 4];
const a2 = [3, 4, 5, 6];
console.log(intersectArrays(a1, a2));

// 82. Split Array into Smaller Chunks
function chunkArray(arr, chunkSize) {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
        result.push(arr.slice(i, i + chunkSize));
    }
    return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 2)); 

// 83. Include a JS File in Another JS File
import { printHello } from './part1.js';
printHello(); 
console.log("This is part9.js running after part1.js");

// 84. Get File Extension
function getFileExtension(filename) {
    const parts = filename.split('.');
    return parts.length > 1 ? parts.pop() : '';
}
console.log(getFileExtension("mais.pdf")); 

// 85. Check if a Variable is Undefined or Null
function isUndefinedOrNull(value) {
    return value === undefined || value === null;
}
let aa;
let bb = null;
let cc = 0;
console.log(isUndefinedOrNull(aa)); 
console.log(isUndefinedOrNull(bb));
console.log(isUndefinedOrNull(cc)); 

// 86. Set a Default Parameter Value for a Function
function greet(name = "Anyone") {
    return `Hello, ${name}!`;
}
console.log(greet("Mais"));
console.log(greet());      

// 87. Illustrate Different Set Operations
function setOperations() {
    const setA = new Set([1, 2, 3, 4]);
    const setB = new Set([3, 4, 5, 6]);

    const union = new Set([...setA, ...setB]);
    const intersection = new Set([...setA].filter(x => setB.has(x)));
    const difference = new Set([...setA].filter(x => !setB.has(x)));

    return { union, intersection, difference };
}
console.log(setOperations());

// 88. Generate a Random Number Between Two Numbers
function randomBetween(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}
console.log("Random number between 10 and 20:", randomBetween(10, 30));

// 89. Get the Current URL
function getCurrentURL() {
    return window.location.href; 
}
console.log("Current URL:", getCurrentURL());

// 90. Validate an Email Address
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
console.log("Is valid email 'maisarman6@gmail.com'? ", validateEmail("maisarman6@gmail.com")); 
console.log("Is valid email 'maisarman6.com'? ", validateEmail("maisarman6.com")); 