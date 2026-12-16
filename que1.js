// write a program that stores a student's name and three subject marks , 
// then print total, average and a pass/fail msg (pass if avg >= 40) using a ternary.

let studentName = "Rahul";

let english = 60;
let maths = 50;
let science = 45;

// calculate total
let total = english + maths + science;

// calculate average 
let average = total / 3;

// calculate result 
let result = average >= 40 ? "pass" : "fail";

console.log ("student Name:", studentName);
console.log ("Total:", total);
console.log ("Average:", average);
console.log ("Result:", result);