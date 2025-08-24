// let matrix = ['0123']
// {'1012'}
// {'2101'}
// console.log(matrix)'



// a. Counting; 1 to 15
// let counting = [];
// for (let i = 1; i <= 15; i++) {
//   counting.push(i);
// }
// console.log("Counting: " + counting.join(", "));

// // b. Reverse counting: 10 to 1
// let reverseCounting = [];
// for (let i = 10; i >= 1; i--) {
//   reverseCounting.push(i);
// }
// console.log("Reverse counting: " + reverseCounting.join(", "));

// // c. Even numbers: 0 to 20
// let even = [];
// for (let i = 0; i <= 20; i += 2) {
//   even.push(i);
// }
// console.log("Even: " + even.join(", "));

// // d. Odd numbers: 1 to 19
// let odd = [];
// for (let i = 1; i < 20; i += 2) {
//   odd.push(i);
// }
// console.log("Odd: " + odd.join(", "));

// // e. Series: 2k to 20k
// let series = [];
// for (let i = 2; i <= 20; i += 2) {
//   series.push(i + "k");
// }
// console.log("Series: " + series.join(", "));




let number = parseInt(prompt("Enter the number to print the multiplication table:"));
 let length = parseInt(prompt("Enter the length of the multiplication table:"));

 for (let i = 1; i <= length; i++) {
   console.log(`${number} x ${i} = ${number * i}`);
 }

// let bakeryItems = ["cake", "bread", "cookie", "puff", "donut"];


// let userInput = prompt("Welcome to the Bakery! What would you like to buy?")


// if (bakeryItems.includes(userInput)) {
//   alert(`your osder is resived`);
// } else {
//   alert(`Sorry, it  is not available.`);
// }



