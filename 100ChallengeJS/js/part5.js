// 41. Remove a Property from an Object
const person = {
    name: "Mais",
    age: 21,
    city: "Nablus"
};

console.log("Before deletion:", person);
delete person.age;
console.log("After deletion:", person);

// 42. Check Whether a String Starts and Ends with Certain Characters
function startsAndEndsWith(str, startChar, endChar) {
    return str.startsWith(startChar) && str.endsWith(endChar);
}
console.log(startsAndEndsWith("Mais", "M", "s")); 

// 43. Check If a Key Exists in an Object
function keyExists(obj, key) {
    return obj.hasOwnProperty(key);
}
let userData = { name: "Mais", age: 21 };

console.log("Does 'age' exist?", keyExists(userData, "age"));  


// 44. Clone a JavaScript Object
function cloneObject(obj) {
    // Method 1: Using Object.assign
    let clone1 = Object.assign({}, obj);
    // Method 2: Using spread operator
    let clone2 = { ...obj };
    // Method 3: Using JSON
    let clone3 = JSON.parse(JSON.stringify(obj));
    return [clone1, clone2, clone3];
}
console.log("Cloned objects:", cloneObject(userData));

// 45. Loop Through an Object
const user = { name: "Mais", age: 21, city: "Nablus" };

for (let key in user) {
    if (user.hasOwnProperty(key)) { 
        console.log(key + ": " + user[key]);
    }
}

// 46. Merge Properties of Two Objects
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const objA = { name: "Mais", age: 21 };
const objB = { city: "Nablus", country: "Palestine" };

const merged = mergeObjects(objA, objB);
console.log(merged);

// 47. Count the Number of Keys/Properties in an Object
function countKeys(obj) {
    return Object.keys(obj).length;
}
console.log("Number of keys:", countKeys(user));

// 48. Add Key/Value Pair to an Object
function addKeyValue(obj, key, value) {
    obj[key] = value;
    return obj;
}
console.log(addKeyValue(user, "gender", "female")); 

// 49. Replace All Occurrences of a String
function replaceAllOccurrences(str, search, replacement) {
    return str.split(search).join(replacement);
}
console.log(replaceAllOccurrences("Hello world", "world", "Mais"));

// 50. Create Multiline Strings using Template Literals
const multilineString = `This is line 1
This is line 2
This is line 3`;
console.log(multilineString);