// Your task:
// 1. Create a Promise.
// 2. Create a variable paymentSuccessful = true.
// 3. If true, call resolve("Payment successful").
// 4. Otherwise, call reject("Payment failed").
// 5. Handle success using .then().
// 6. Handle failure using .catch().

let paymentSuccessful = false;
 const payment =new  Promise((resolve,reject)=>{
    if(paymentSuccessful){
        resolve("Payement Successful")
    }else{
        reject("payment failed")
    }
 })
payment.then((result)=>{
    console.log(result)
})

.catch((error)=>{
    console.log(error)
});


// Create two Promises:
// - First Promise should resolve with "JavaScript".
// - Second Promise should resolve with "Node.js".


const first =  Promise.resolve("JavaScript");
const second  =  Promise.resolve("Node.js");
 
Promise.all([first,second])
.then((result)=>{
    console.log(result);
})



// Create two Promises:
// 1. First Promise resolves with "Payment successful".
// 2. Second Promise rejects with "Order failed".
// Use Promise.allSettled() and print the results.

const one = Promise.resolve("payment susscessfull");
const two = Promise.reject("Order failed");
Promise.allSettled([one,two])
.then((result)=>{
    console.log(result);
})