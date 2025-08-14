// 51. Format Numbers as Currency Strings
function formatCurrencySimple(amount) {
    return "$" + amount.toFixed(2);
}
console.log(formatCurrencySimple(9999)); 

// 52. Generate a Random Alphanumeric String
function generateRandomString(length) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
console.log("Random String:", generateRandomString(10));

// 53. Check If a String Starts with Another String
function startsWithSubstring(str, substring) {
    return str.startsWith(substring);
}
console.log("Does 'MaisArman' start with 'Arman'?", startsWithSubstring("MaisArman", "Arman")); 

// 54. Trim a String
function trimString(str) {
    return str.trim();
}
console.log("Trimmed string:", `"${trimString("   Mais Arman   ")}"`); 

// 55. Convert Objects to Strings
function objectToString(obj) {
    return JSON.stringify(obj);
}
let maisInfo = { name: "Mais", age: 21 };
console.log("Object as string:", objectToString(maisInfo));

// 56. Check Whether a String Contains a Substring
function containsSubstring(str, substring) {
    return str.includes(substring);
}
console.log("Does 'Mais Arman' contain 'mais'?", containsSubstring("Mais Arman", "mais")); 

// 57. Compare Two Strings
function compareStrings(str1, str2) {
    return str1 === str2;
}
console.log("Are 'mais' and 'Mais' equal?", compareStrings("mais", "Mais")); 

// 58. Encode a String to Base64
function encodeBase64(str) {
    return btoa(str); 
}
console.log("Base64 of 'Mais':", encodeBase64("Mais")); 

// 59. Replace All Instances of a Character in a String
function replaceCharacterAll(str, targetChar, replacementChar) {
    return str.split(targetChar).join(replacementChar);
}
console.log(replaceCharacterAll("mama", "a", "o"));

// 60. Replace All Line Breaks with <br>
function replaceLineBreaks(str) {
    return str.replace(/\n/g, "<br>");
}
const text = `Line 1
Line 2
Line 3`;
console.log(replaceLineBreaks(text));
