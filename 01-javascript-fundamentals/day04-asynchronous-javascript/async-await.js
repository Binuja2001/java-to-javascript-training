
// Create a function that returns a Promise.
// Use `setTimeout()` to resolve it after two seconds.
// Use `async` and `await` to print:


function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Data recieved");
        },2000)
    }
)
}

async function displayData() {
    console.log("loading...");
    const result = await getData();
    console.log(result);

    
}
displayData();