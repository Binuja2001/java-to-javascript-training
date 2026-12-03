//Create an object called product with name and price. Create a new object with an updated price of 1500, without changing the original object.

const product={
    name:"Mobile",
    price: 233445
};

const updatedprodcut={
    ...product,
    price:98777
};
  
console.log("orginal price" , product);
console.log("updated price " , updatedprodcut)


//2 const numbers = [10, 20, 30, 40];  Create a new array called updatedNumbers without the number 30.

const numbers = [10, 20, 30, 40];
const updatednumbers= numbers.filter(number => number!==30);
console.log(updatednumbers);