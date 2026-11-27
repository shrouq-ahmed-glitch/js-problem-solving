

// ////first question is done ////////

// var name = prompt("Enter Your Name");
// var age = Number(prompt("Enter Your Age"));

// var birthday = 2026 - age;

// console.log('"Hello ' + name + "! You are " + age + " years old and you were born around " + birthday +'"');

//////1//////////////////////////////////////////////////////////////////////////////////////




// //// question  2 is done ////////



// var egp = Number(prompt("Enter amount in EGP"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;


// console.log('"' + egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + ' GBP"');


// //////////2/////////////////////////////////////////////////





// //// question 3 is done ////////

// var num = Number(prompt("Enter a number "));

// if (num % 2 == 0) {
//     console.log('"' + num + " is an even number" + '"');
// } else {
//     console.log('"' + num + " is an odd number" + '"');
// }

// ///////3//////////////////////////////////////////



// // //// question 4 is done ////////


// var hour = Number(prompt("Enter the hour "));

// if (hour >= 0 && hour <= 11) {
//     console.log("Good Morning");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good Afternoon");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good Evening");
// }

// //////////4/////////////////////////////////////////////////


// // //// question 5 is done ////////


// var score1 = Number(prompt("score1"));
// var score2 = Number(prompt("score2"));
// var score3 = Number(prompt("score3"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log('"' + "Average: " + average.toFixed(2) + ", Status: Pass" + '"');
// } else {
//     console.log('"' + "Average: " + average.toFixed(2) + ", Status: Fail" + '"');

// }

// ////////////5////////////////////////////////////////



// // //// question 6 is done ////////


// var num1 = Number(prompt("Enter the first number"));
// var num2 = Number(prompt("Enter the second number"));

// var operator = prompt("Enter an operator (+, -, *, /)");

// switch (operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;

//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;

//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;

//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;

//     default:
       
//         break;
// }


// ///////6//////////////////////////////////////////////////////////////



// / // //// question 7 is done ////////


// var num = Number(prompt("Enter a number"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


// //////////////////////7/////////////////////


// / // //// question 8 is done ////////

// var result = "";

// for (var i = 2; i <= 10; i += 2) {
//     result = result + i;
// }

// console.log(result);

// ////////////8///////////////////////////////////////////////////



// //// question 9 is done ///////

// var result = 1;

// for (var i = 1; i <= 5; i++) {
//     result=result* i
// } 

// console.log(result );



// /////////////9/////////////////////////


// //// question 10 is done ///////


// var n = 1;

// while (n * n <= 50) {
//   n++;
// }
// console.log(n);



// ///////////////10//////////////////////////////////////////////////

// //// question 11 is done ///////

// var num1 = Number(prompt("Enter the first number"));
// var num2 = Number(prompt("Enter the second number"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// /////////////////11////////////////////////////////////////////





// /// question 12 is done ///////


// var age = Number(prompt("Enter your age"));
// var hasTicket = prompt("Do you have a ticket? (true/false)");

// if (age >= 18 || hasTicket == "true") {
//     console.log("You can enter");
// } else {
//     console.log("You cannot enter");
// }

// /////////////12//////////////////////////////////////////////////////

// /// question 13 is done ///////


// var num1 = Number(prompt("Enter the first number"));
// var num2 = Number(prompt("Enter the second number"));
// var num3 = Number(prompt("Enter the third number"));

// if (num1 > num2) {
//     if (num1 > num3) {
//         console.log("Largest number is: " + num1);
//     } else {
//         console.log("Largest number is: " + num3);
//     }
// } else {
//     if (num2 > num3) {
//         console.log("Largest number is: " + num2);
//     } else {
//         console.log("Largest number is: " + num3);
//     }
// }
// ////////13////////////////////////////////////////////////////////


// /// question 14 is done ///////




// var hours = Number(prompt("Enter hours worked"));
// var rate = Number(prompt("Enter hourly rate"));

// var regular;
// var overtime;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


// /////////////14///////////////////////////////////////////////////////


// // /// question 15 is done ///////



// var weight = Number(prompt("Enter your weight in kg"));
// var height = Number(prompt("Enter your height in meters"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi <= 24.9) {
//     category = "Normal weight";
// } else if (bmi <= 29.9) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// ///////////15////////////////////////////////////////////////////////


// // /// question 16 is done ///////


// var amount = Number(prompt("Enter shopping amount :"));
// var tax = amount * 0.10;

// if (amount > 100) {
//     var discount = amount * 0.05;
// } else {
//     var discount = 0;
// }

// var total = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + total);

// //////16//////////////////////////////////////////////////////////

// / // /// question 17 is done ///////

// var operation = Number(prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit)"));
// var amount;
// var currentBalance;

// switch (operation) {
//     case 1:
//         currentBalance = Number(prompt("Enter current balance"));
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(prompt("Enter amount to withdraw"));
//         currentBalance = Number(prompt("Enter current balance"));

//         currentBalance = currentBalance - amount;

//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         amount = Number(prompt("Enter amount to deposit"));
//         currentBalance = Number(prompt("Enter current balance"));

//         currentBalance = currentBalance + amount;

//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
//         break;
// }
// ///////////////17///////////////////////////////////////////



// // /// question 18 is done ///////

// var result = "";

// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         result = result + "FizzBuzz ";
//     } else if (i % 3 == 0) {
//         result = result + "Fizz ";
//     } else if (i % 5 == 0) {
//         result = result + "Buzz ";
//     } else {
//         result = result + i + " ";
//     }
// }

// console.log(result);

// ////////////18//////////////////////////////////////


// // // /// question 19 is done ///////


// var rows = Number(prompt("Enter number of rows"));

// for (var i = 1; i <= rows; i++) {
//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }

// //////////19////////////////////////////////////////////////////////


// // // /// question 20 is done ///////

// var num = prompt("Enter a number");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);

// ////////////20////////////////////////////////////////////
