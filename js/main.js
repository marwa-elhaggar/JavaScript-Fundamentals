// *  Q-1 write a program that allow to user enter number then print it

// var num = +window.prompt("please enter a number ");
// console.log(num);

// *Q-2 Write a program that take number from user then print yes if that number can divide
// * by 3 and 4 otherwise print no

// var num = +window.prompt("please enter a number : ");
// if(num%3===0 && num%4===0){
//     console.log("Yes");
// }else{
//     console.log("No");
// }

// *Q-3 Write a program that allows the user to insert 2 integers then print the max

// var firstNumber = +window.prompt("please enter first  number : ");
// var secondNumber = +window.prompt("please enter second number : ");
// if(firstNumber > secondNumber ){
//     console.log(firstNumber);
// } else if(firstNumber < secondNumber){
//     console.log(secondNumber);
// } else{
//     console.log("both are equal ! ")
// }

//*Q-4 Write a program that allows the user to insert an integer then print negative if it is
//*negative number otherwise print positive.

// var num = +window.prompt("enter a number ");

// if(num>0){
//     console.log("Positive")
// }else if (num<0){
//     console.log("Negative");
// }else{
//     console.log("it's a zero ")
// }

//*Q-5 Write a program that take 3 integers from user then print the max element
//*and the min element.

// var number_1 = +window.prompt("enter first number : ");
// var number_2 = +window.prompt("enter second number : ");
// var number_3 = +window.prompt("enter third number : ");

// if (number_1 > number_2 && number_1 > number_3) {
//   if (number_2 < number_1 && number_2 < number_3) {
//     console.log("max number :" + number_1);
//     console.log("min num is : " + number_2);
//   } else if (number_3 < number_1 && number_3 < number_2) {
//     console.log("max number :" + number_1);
//     console.log("min num is : " + number_3);
//   }
// } else if (number_2 > number_1 && number_2 > number_3) {
//   if (number_1 < number_2 && number_1 < number_3) {
//     console.log("max number :" + number_2);
//     console.log("min num is : " + number_1);
//   } else if (number_3 < number_1 && number_3 < number_2) {
//     console.log("max number :" + number_2);
//     console.log("min num is : " + number_3);
//   }
// } else if (number_3 > number_1 && number_3 > number_2) {
//   if (number_1 < number_2 && number_1 < number_3) {
//     console.log("max number :" + number_3);
//     console.log("min num is : " + number_1);
//   } else if (number_2 < number_1 && number_2 < number_3) {
//     console.log("max number :" + number_3);
//     console.log("min num is : " + number_2);
//   }
// }

// * Q-6 Write a program that allows the user to insert integer number then
//*check If a number is oven or odd

// var num = +window.prompt("enter a number ");
// if(num%2===0){
//     console.log("even");
// }else{
//     console.log("odd");
// }

// * Q-7 Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
//* then print vowel otherwise print consonant

// var char = window.prompt("enter a character : ");

// if (
//   char == "a" ||
//   char == "o" ||
//   char == "e" ||
//   char == "i" ||
//   char == "u" ||
//   char === "A" ||
//   char === "U" ||
//   char === "O" ||
//   char === "E" ||
//   char === "I"
// ) {
//   console.log("vowel");
// } else {
//   console.log("consonant");
// }

// * Q-8 Write a program that allow suser to insert integer then print all numbers between 1 to
//* that’s number

// var num = +window.prompt("enter a number ");

// for (var i = 1 ; i<=num ; i++){
//     console.log(i);
// }

// * Q-9 Write a program that allows user to insert integer then print a multiplication table up to 12.

// var num = +window.prompt("enter a number : ");

// for (var i =1 ; i <=12 ; i++){
//     console.log(num * i);
// }

//  * Q-10 Write a program that allows to user to insert number then print all even numbers
//* between 1 to this number

// var num = +window.prompt("enter a number : ");

// for ( var i = 1 ; i<=num ;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

// *Q-11 Write a program that take two integers then print the power
// var num_1 = + window.prompt("enter number 1 : ");
// var num_2 = +window.prompt("enter number 2 :");
// var result = 1;
// for(var i = 1 ; i<=num_2 ; i++){

//    result *= num_1;

// }

// console.log(result);

// * Q-12 Write a program to enter marks of five subjects and calculate total, average and
//* percentage.

// var mark;
// var total = 0;

// for (var i = 1; i <= 5; i++) {
//   mark = +window.prompt("enter mark number ");
//   total += mark;
// }

// var average = total / 5;
// var percentage = (total / 500) * 100;

// console.log(
//   "total mark : " +
//     total +
//     "  Average :" +
//     average +
//     "   Percentage : " +
//     percentage
// );

// * Q-13 Write a program to input month number and print number of days in that
//*month.

//  var month = +window.prompt("enter month number : ");

// if(month===4 || month===6 || month===9 || month ===11){
//     console.log("days in month : " + 30)
// } else if (month===2){
//     console.log("days in month : " + 28)
// }else{
//     console.log("days in month :" + 31)
// }

// *14- Write a program to input marks of five subjects
// *Physics, Chemistry, Biology, Mathematics and Computer
// *, Find percentage and grade

// var mark;
// var total = 0;
// var grade;

// for (var i = 1; i <= 5; i++) {
//   mark = +window.prompt("enter mark  ");
//   total += mark;
// }

// var percentage = (total / 500) * 100;

// switch (true) {
//   case percentage >= 90:
//     grade = "A";

//     break;
//   case percentage >= 80:
//     grade = "B";

//     break;
//   case percentage >= 70:
//     grade = "C";

//     break;
//   case percentage >= 60:
//     grade = "D";

//     break;
//   case percentage >= 40:
//     grade = "E";

//     break;
//   case percentage < 40:
//     grade = "F";

//     break;

// }

// console.log("percentage is : " + percentage + " grade is :"+grade)

//* Q-15 Write a program to print total number of days in month

// var month = +window.prompt("enter month number : ");

// switch (month) {
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("30");
//     break;
//   case 2:
//     console.log("28");
//     break;

//   default:
//    console.log("31");
// }

//* Q-16 Write a program to check whether an alphabet is vowel or consonant
// var char = window.prompt("enter a character : ");
// switch (char) {
//   case "a":
//   case "A":
//     console.log("vowel");
//     break;
//   case "i":
//   case "I":
//     console.log("vowel");
//     break;
//   case "O":
//   case "o":
//     console.log("vowel");
//     break;
//   case "U":
//   case "u":
//     console.log("vowel");
//     break;
//   case "E":
//   case "e":
//     console.log("vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

//* Q-17  Write a program to find maximum between two numbers

// var firstNumber = +window.prompt("please enter first  number : ");
// var secondNumber = +window.prompt("please enter second number : ");

// switch (true) {
//   case firstNumber > secondNumber:
//     console.log("max is :" + firstNumber);
//     break;

//   case secondNumber > firstNumber:
//     console.log(" max is : " + secondNumber);
//     break;
// }

// * Q-18 Write a program to check whether a number is even or odd

// var num = +window.prompt("enter a number ");

// switch (true) {
//   case num % 2 === 0:
//     console.log("even");

//     break;

//   default:
//     console.log("odd");
// }

// * Q-19 Write a program to check whether a number is positive or negative or zero

// var num = +window.prompt("enter a number ");

// switch (true) {
//   case num > 0:
//     console.log("Positive");

//     break;
//   case num < 0:
//     console.log("negative");
//     break;

//   default:
//     console.log("Zero");
// }

//*Q-20 Write a program to create Simple Calculator

// var firstNumber = +window.prompt("enter first number : ");
// var sign = window.prompt("enter the sign :");
// var secondNumber = +window.prompt("enter second number : ");

// switch (sign) {
//   case "+":
//     console.log(firstNumber + secondNumber);
//     break;

//   case "-":
//     console.log(firstNumber - secondNumber);
//     break;

//   case "*":
//     console.log(firstNumber * secondNumber);
//     break;

//   case "/":
//     console.log(firstNumber / secondNumber);

//     break;

//   default:
//     break;
// }
