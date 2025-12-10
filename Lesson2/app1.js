var city = "Hà Nội";
let age = 25;
const PI = 3.14;

let temperature = 30.5; 
let greeting = "Hello, welcome to JavaScript!";
let isJavaScriptFun = true; 
let nothing = null; 
let notDefined; 
let uniqueID = Symbol("id"); 
let numbers = [1, 2, 3, 4, 5]; 
let person = { name: "Minh", age: 25 }; 

let greetingUppercase = greeting.toUpperCase();
let greetingReplaced = greeting.replace("Hello", "Good afternoon");

function checkAge(age) {
  if (age >= 18) {
    return "Bạn đã đủ tuổi trưởng thành.";
  } else {
    return "Bạn vẫn chưa đủ tuổi trưởng thành.";
  }
}

console.log(checkAge(age));
console.log("Thành phố:", city);
console.log("Lời chào gốc:", greeting);
console.log("Lời chào in hoa:", greetingUppercase);
console.log("Lời chào thay thế:", greetingReplaced);