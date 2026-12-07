function greet(name) {
    console.log("Good morning " + name);
}

function welcome(callback) {
    callback("Binuja");
}

welcome(greet);



