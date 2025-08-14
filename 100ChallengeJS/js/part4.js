// 31. Convert Decimal to Binary
function decimalToBinary(num) {
    return num.toString(2);
}
console.log("Binary of 9:", decimalToBinary(9)); 

// 32. Find ASCII Value of Character
function findASCIIValue(char) {
    return char.charCodeAt(0);
}
console.log("ASCII value of 'M':", findASCIIValue('M')); 

// 33. Check Whether a String is Palindrome
function isPalindrome(str) {
    let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    let reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}
console.log("Is 'Mais' a palindrome?", isPalindrome("Mais"));

// 34. Sort Words in Alphabetical Order
function sortWords(sentence) {
    return sentence
        .split(" ")
        .sort((a, b) => a.localeCompare(b))
        .join(" ");
}
console.log("Sorted words:", sortWords("Mais Samma momo soso Hello Ahmed"));

// 35. Replace Characters in a String
function replaceCharacter(str, myChar, replacementChar) {
    return str.split(myChar).join(replacementChar);
}
console.log(replaceCharacter("hello mais", "a", "1")); 

// 36. Reverse a String (without using built-in reverse)
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log(reverseString("MaisArman")); 

// 37. Create Objects in Different Ways

// 1. Using Object Literal
const person1 = { name: "Meso", age: 21 };

// 2. Using Constructor Function (class syntax)
class PersonObj {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const person2 = new PersonObj("Mais", 21);

// 3. Using Object.create()
const personProto = {
    greet: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

const person3 = Object.create(personProto);
person3.name = "Mais";
person3.age = 21;

console.log(person1);
console.log(person2); 
person3.greet();     


// 38. Count the Occurrences of a Character in a String
function countCharacter(str, char) {
    let count = 0;
    for (let c of str) {
        if (c === char) count++;
    }
    return count;
}
console.log("Occurrences of 'm':", countCharacter("mais arman", "m")); 

// 39. Convert First Letter of a String to Uppercase
function capitalizeFirstLetter(str) {
    if (!str) return "";
    return str[0].toUpperCase() + str.slice(1);
}
console.log(capitalizeFirstLetter("mais")); 

// 40. Count the Number of Vowels in a String
function countVowels(str) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) count++;
    }
    return count;
}
console.log("Number of vowels in 'Mais Arman':", countVowels("Mais Arman")); 