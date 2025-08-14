// 61. Display Date and Time
function displayDateTime() {
    const now = new Date();
    console.log("Current Date and Time:", now.toString());
}
displayDateTime();

// 62. Check Leap Year
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log("Is 2025 a leap year?", isLeapYear(2025)); 

// 63. Format the Date as MM/DD/YYYY
function formatDate(date) {
    const mm = String(date.getMonth() + 1).padStart(2, "0"); 
    const dd = String(date.getDate()).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${mm}/${dd}/${yyyy}`;
}
console.log("Formatted Date:", formatDate(new Date())); 

// 64. Display Current Date
function displayCurrentDate() {
    const today = new Date();
    console.log("Current Date:", today.toDateString());
}
displayCurrentDate();

// 65. Compare the Value of Two Dates
function compareDates(date1, date2) {
    const d1 = new Date(date1).getTime();
    const d2 = new Date(date2).getTime();

    if (d1 === d2) return "Dates are equal";
    return d1 < d2 ? "First date is earlier" : "Second date is earlier";
}
console.log(compareDates("2025-08-14", "2025-08-15")); 

// 66. Create a Countdown Timer
function countdownTimer(seconds) {
    let remaining = seconds;
    const interval = setInterval(() => {
        if (remaining >= 0) {
            console.log(`Time remaining: ${remaining} seconds`);
            remaining--;
        } else {
            clearInterval(interval);
            console.log("Countdown finished!");
        }
    }, 1000);
}
countdownTimer(5);

// 67. Remove Specific Item from an Array
function removeItemFromArray(arr, item) {
    return arr.filter(e => e !== item);
}
const colors = ["red", "blue", "green", "red"];
console.log(removeItemFromArray(colors, "red")); 

// 68. Check if an Array Contains a Specified Value
function arrayContains(arr, value) {
    return arr.includes(value);
}
console.log(arrayContains(colors, "blue")); 

// 69. Insert Item in an Array at a Specific Position
function insertItem(arr, item, index) {
    arr.splice(index, 0, item);
    return arr;
}
let numbers = [1, 2, 3, 5];
console.log(insertItem(numbers, 4, 3)); 

// 70. Append an Object to an Array
function appendObject(arr, obj) {
    arr.push(obj);
    return arr;
}
let objArray = [{ name: "Mais" }];
console.log(appendObject(objArray, { name: "Arman" })); 