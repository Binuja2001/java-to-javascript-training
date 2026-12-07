// Write two functions:
// - first() prints "First function".
// - second() calls first() and prints "Second function".
// Call second().

// Question: Which function's message will appear first?



function first(){
    console.log("First function");
}

function second(){
     first();
    console.log("Second function")
   
}

second();