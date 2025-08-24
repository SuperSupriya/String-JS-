// String Methods
//1) str.toUpperCase() - converts a string to uppercase letters
let name = "Supriya";
console.log(name.toUpperCase());
let animalName = "LION";
console.log(animalName.toLowerCase());

//2 indexOF() - returns the index of the first occurrence of a specified text in a string
let msg = "India is my country";
console.log(msg.indexOf("country"));
console.log(msg.indexOf("is"));
console.log(msg.indexOf("love"));

//3 Method Chaining - calling multiple methods on a single line of code
let username = "Supriya";
console.log(username.toUpperCase().trim());

//4 slice() - extracts a part of a string and returns it as a new string
let str = "I Love JavaScript";
console.log(str.slice(3));
console.log(str.slice(2, 6));
console.log(str.slice(-6));

//5 replace() - replaces a specified value with another value in a string
let message = "I love JavaScript";
console.log(message.replace("JavaScript", "ReactJS"));
console.log(message.replace("Java", "Type"));
console.log(message.replace("I", "We"));

//6 repeat() - repeats a string a specified number of times
let text = "HelloWorld";
console.log(text.repeat(10));

//PRACTICE QUESTIONS
//qs1
let msg2 = "help";
console.log(msg2.trim().toUpperCase());
//qs2
let name2 = "ApnaCollege";
console.log(name2.slice(4,9));
console.log(name2.indexOf("na"));
console.log(name2.replace("Apna", "Our"));

//qs3
console.log(name2.slice(4,11).replace("l", "t"));
