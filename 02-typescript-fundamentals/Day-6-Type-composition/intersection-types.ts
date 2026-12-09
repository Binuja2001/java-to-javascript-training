// 1. Create a type called Person with:
//    - name: string
//    - age: number
// 2. Create another type called Employee with:
//    - department: string
//    - salary: number
// 3. Combine both types using an Intersection Type called EmployeeDetails.
// 4. Create an object called emp1 containing all four properties.
// 5. Print the object.



type Person ={
    name:string;
    age:number;
}
type Employee={
    department:string;
    salary:number;
}
type  EmployeeDetails = Person & Employee;
let emp1 : EmployeeDetails={
    name:"Binuja",
    age:25,
    department :"IT",
    salary:1000000
}
console.log(emp1);