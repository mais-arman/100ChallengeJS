// 71. Check If an Object is an Array
function isArray(obj) {
    return Array.isArray(obj);
}
console.log(isArray([1, 2, 3])); 

// 72. Empty an Array
function emptyArray(arr) {
    arr.length = 0;
    return arr;
}
let arrToEmpty = [1, 2, 3];
console.log(emptyArray(arrToEmpty));

// 73. Add Element to Start of an Array
function addToStart(arr, element) {
    arr.unshift(element);
    return arr;
}
let names = ["mais", "sama"];
console.log(addToStart(names, "suhaila")); 

// 74. Remove Duplicates from an Array
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
let nums = [1, 2, 2, 3, 4, 4, 5, 6, 7];
console.log(removeDuplicates(nums)); 

// 75. Merge Two Arrays and Remove Duplicate Items
function mergeArraysUnique(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}
const arrA = [1, 2];
const arrB = [2, 3, 4, 5];
console.log(mergeArraysUnique(arrA, arrB));

// 76. Sort Array of Objects by Property Values
function sortObjectsByProperty(arr, prop) {
    return arr.sort((a, b) => {
        if (a[prop] < b[prop]) return -1;
        if (a[prop] > b[prop]) return 1;
        return 0;
    });
}
const people = [
    { name: "Mais", age: 21 },
    { name: "Samaa", age: 20 },
];
console.log(sortObjectsByProperty(people, "age"));

// 77. Create Two Dimensional Array (Matrix)
function createMatrix(rows, cols, initialValue = 0) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = Array(cols).fill(initialValue);
        matrix.push(row);
    }
    return matrix;
}
console.log(createMatrix(2, 4)); 

// 78. Extract Given Property Values from Objects as Array
function extractProperty(arr, prop) {
    return arr.map(obj => obj[prop]);
}
console.log(extractProperty(people, "name")); 

// 79. Compare Elements of Two Arrays
function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    return arr1.every((val, index) => val === arr2[index]);
}
console.log(arraysEqual([1, 2, 3], [1, 2, 3])); 

// 80. Get Random Item from an Array
function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
const myColors = ["red", "blue", "green", "yellow"];
console.log("Random color:", getRandomItem(myColors));
