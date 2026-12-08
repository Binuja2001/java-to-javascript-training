// Create an interface called Car with:
// 1. brand – string
// 2. model – string
// 3. year – number
// 4. color – optional string
// Create an object called car1 with these values:
// - brand: Toyota
// - model: Innova
// - year: 2024



interface Car{
    brand : string;
    model : string;
    year  : number;
    color?: string;
}

const car1 : Car={
   brand: "Toyota",
   model: "Innova",
   year: 2024

};
// Create:
// - Person interface with name and age.
// - Manager interface extending Person, with an additional department property.
// Create a Manager object.

interface Person{
    name:string;
    age:number;
}
interface Manager extends Person{
    department:string;
}

const manager1 : Manager ={
    name:"Binuja",
    age :25,
    department :"IT"
}


// Type Alias
// Create a type called Product with:
// - name – string
// - price – number
// - category – string
// Create a product object.

type Product ={
    name:string;
    price:number;
    category:string;
}
const product1: Product ={
    name: "mobile",
    price:8977,
    category:"touchphone"
}


// Create a type called ID that accepts either number or string.
// Create two variables using this type.

type ID = number | string;

const employeeId: ID = 101;
const customerId: ID = "CUS101";

console.log(employeeId);
console.log(customerId);

