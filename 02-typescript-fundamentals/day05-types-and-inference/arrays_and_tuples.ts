// Write a program that:
// 1. Creates an array of 3 fruits.
// 2. Adds "Orange" using push().
// 3. Removes the last fruit using pop().
// 4. Changes the first fruit to "Pineapple".
// 5. Prints the final array and its length.


let fruits : string[]=["grapes","apple","mango"];
fruits.push("orange");
fruits.pop();
fruits[0]="Pineapple";
console.log(fruits);
console.log(fruits.length);



// Create a tuple called student.
// Store your name (string) and age (number).
// Print both values separately.

let student :[string,number]=["Binuja",25];
console.log(student[0]);
console.log(student[1]);