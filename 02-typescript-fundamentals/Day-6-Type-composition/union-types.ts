// Create a variable called userId that accepts:
// - A number
// - A string
// Assign both values one after another and print each value.

// Also create a function called displayUserId() that accepts a number or string and prints it.



let userId:number|string;
userId=101;
console.log(userId);
userId="One Hundred One";
console.log(userId);


function displayUserId(id:string|number) {
    console.log(id);

}
displayUserId(101);
displayUserId("One Hundred One");