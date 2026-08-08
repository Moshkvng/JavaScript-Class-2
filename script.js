// Operators
// Arithmetic
// Logical
// Conditional
// Comparison

// Ternary**
// Assignment**

// let digit1 = 10;
// let digit2 = 20;

// + - / * % ++ --

// console.log(digit1 + digit2);
// console.log(digit2 - digit1);
// console.log(digit2 * digit1);
// console.log(digit2 / digit1);
// console.log(digit2 % digit1);

// digit1++;
// digit1++;
// digit1++;
// digit1++;
// digit1++;
// digit1++;
// digit1--;
// console.log(digit1);

// || or
// && and

// ==
// ===
// >
// <
// >=
// <=

/* buy 5 bananas, if there are oranges, buy 3 oranges, else buy 5 bananas

5 bananas
3 oranges  */

// let digit1 = 10;
// let digit2 = "10";

// let letter1 = "apple";
// let letter2 = "arrow";

// console.log(digit1 === digit2);
// console.log(letter2 > letter1);

let digit1 = 10;
let digit2 = 20;

// console.log(digit2 > digit1 || digit2 == digit1 || ); -- truthy value
// console.log(digit2 > digit1 && digit2 == digit1); -- falsy value

// let user = "James";

// buy 5 bananas, if there are oranges, buy 3 oranges
// let isOrange = true;

// if (isOrange == true) {
//   console.log("I will buy 3 oranges");
// } else {
//   console.log("I will buy 5 bananas");
// }

// // if (digit1 > digit2) {
// //   console.log("Oh wow, that's false");
// // }

// let ask = prompt("Submit a value from number 0 - 10");

// if (Number(ask) === 10) {
//   console.log("Yay! you won.");
// } else {
//   console.log("Sorry, you lost");
// }

/* 
Using a prompt ---
You're a bouncer at a bar. Given an age variable, create a conditional that satisfies the following requirements...
If a patron is older than 21, print out "Come on in!".
If a patron is between 18 and 21, print out "Come on in (but no drinking)!".
If a patron is younger than 18, print out "You're too young to be in here!".
If a patron is older than 75, print out "Are you sure you want to be here?". 
*/

// let age = Number(prompt("How old are you?"));

// if (age <= 0) {
//   console.log("Invalid Input");
// }
// if (age > 0 && age < 18) {
//   console.log("You're too young to be in here!");
// }
// if (age >= 18 && age <= 21) {
//   console.log("Come on in, but no drinking");
// }
// if (age > 21 && age <= 75) {
//   console.log("Come on in");
// }
// if (age > 75) {
//   console.log("Are you sure you want to be here?");
// }

// let value = 'apple';
let ask = prompt("Guess a popular fruit between apple and mango");

if (ask == "apple") {
  console.log("Incorrect");
} else if (ask == "mango") {
  console.log("Correct");
} else if (ask == "guava") {
  console.log("Wrong answer");
} else {
  console.log("You gave a wrong response");
}


// Assignment

// let no1 = Number(prompt("Enter first number"))
// let no2 = Number(prompt("Enter second number"))

// if (no1 > no2) {
//     console.log(no1 + " is the greater number");
// } else if(no2 > no1) {
//     console.log(no2 + " is the greater number");
// } else {
//     console.log("No one is greater")
// }


// let no = Number (prompt("Enter a number"));
// if (no % 2 === 0 ) {
//     console.log(no + " is even")
// }
// else {
//     console.log (no + " is odd")
// }

// let amount = Number(prompt("Enter purchase amount in Naira:"));
// let discount = 0;

// if (amount >= 100000) {
//     discount = amount * 0.20;
// } else if (amount >= 50000) {
//     discount = amount * 0.10;
// }

// let finalAmount = amount - discount;

// console.log("Purchase Amount: ₦" + amount);
// console.log("Discount: ₦" + discount);
// console.log("Amount to Pay: ₦" + finalAmount);

let math = Number(prompt("Enter Mathematics score:"));
let eng = Number(prompt("Enter English score:"));
let Art = Number(prompt("Enter Fine Art score:"));
let chem = Number(prompt("Enter Chemistry score:"));
let comp = Number(prompt("Enter Computer Science score:"));
let acc = Number(prompt("Enter Financial Accounting score:"));
let socials = Number(prompt("Enter Social Studies score:"));
let phys = Number(prompt("Enter Physics score:"));
let geo = Number(prompt("Enter Geography score:"));

if (
    math < 0 || math > 100 || eng < 0 || eng > 100 || Art < 0 || Art > 100 || chem < 0 || chem > 100 || comp < 0 || comp > 100 || acc < 0 || acc > 100 || socials < 0 || socials > 100 || phys < 0 || phys > 100 || geo < 0 || geo > 100
)

let average = (math + eng + Art + chem + comp + acc + socials + phys + geo) / (9);

if (average >= 85) {
    console.log ("Exellent");
} else if (average >= 70) {
    console.log ("Very Good")
} else if (average >= 60) {
    console.log ("Good")
} else if (average >= 50) {
    console.log ("Pass") 
} else {
    console.log ("Fail")
}