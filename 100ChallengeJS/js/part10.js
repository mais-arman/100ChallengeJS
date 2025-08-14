// 91. Check if a Variable is a Function
function isFunction(variable) {
    return typeof variable === "function";
}
console.log("Is function?", isFunction(function() {}));
console.log("Is function?", isFunction(7));         

// 92. Work With Constants
const PI = 3.14159;
console.log("PI:", PI);

// 93. Pass Parameter to a setTimeout() Function
function greetPerson(name) {
    console.log(`Hello, ${name}!`);
}
setTimeout(() => greetPerson("Mais"), 2000); 

// 94. Generate a Range of Numbers and Characters
function generateRange(start, end) {
    const result = [];
    if (typeof start === "number" && typeof end === "number") {
        for (let i = start; i <= end; i++) result.push(i);
    } else if (typeof start === "string" && typeof end === "string") {
        for (let i = start.charCodeAt(0); i <= end.charCodeAt(0); i++) {
            result.push(String.fromCharCode(i));
        }
    }
    return result;
}
console.log("Numbers 1-5:", generateRange(1, 5));
console.log("Chars A-E:", generateRange("A", "E")); 

// 95. Perform Function Overloading 
function addNumbers(...args) {
    if (args.length === 2) return args[0] + args[1];
    if (args.length === 3) return args[0] + args[1] + args[2];
    return 0;
}
console.log(addNumbers(2, 2));     
console.log(addNumbers(1, 2, 3));   
console.log(addNumbers());           

// 96. Implement a Stack
class Stack {
    constructor() {
        this.items = [];
    }
    push(element) {
        this.items.push(element);
    }
    pop() {
        return this.items.pop();
    }
    peek() {
        return this.items[this.items.length - 1];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
const stack = new Stack();
stack.push(1);
stack.push(2);
console.log(stack.peek()); 
stack.pop();
console.log(stack.peek()); 

// 97. Implement a Queue
class Queue {
    constructor() {
        this.items = [];
    }
    enqueue(element) {
        this.items.push(element);
    }
    dequeue() {
        return this.items.shift();
    }
    peek() {
        return this.items[0];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
console.log(queue.peek()); 
queue.dequeue();
console.log(queue.peek()); 

// 98. Check if a Number is Float or Integer
function checkNumberType(num) {
    return Number.isInteger(num) ? "Integer" : "Float";
}
console.log(checkNumberType(5));   
console.log(checkNumberType(5.55)); 

// 99. Pass a Function as a Parameter
function callFunction(fun) {
    console.log("Calling the passed function:");
    fun();
}
callFunction(() => console.log("Hello Mais Function"));

// 100. Get the Dimensions of an Image
function getImageDimensions(imgElement) {
    return { width: imgElement.naturalWidth, height: imgElement.naturalHeight };
}

const img = document.getElementById("maisImage");

img.onload = function() {
    console.log(getImageDimensions(img));
};

if (img.complete) {
    console.log(getImageDimensions(img));
}