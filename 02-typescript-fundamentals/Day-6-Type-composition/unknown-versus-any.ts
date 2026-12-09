// Create a function called processValue.

// Requirements:
// 1. Accept a parameter of type unknown.
// 2. If the value is a string, print it in uppercase.
// 3. If the value is a number, print it with two decimal places.
// 4. If it is any other type, print "Unsupported type".



function processValue(value : unknown){
    if(typeof(value)=== "string"){
        console.log(value.toUpperCase);
    } else if(typeof(value)==="number"){
        console.log(value.toFixed(2));
    }else{
        console.log("Unsupported");
    }

}
processValue("chippy")