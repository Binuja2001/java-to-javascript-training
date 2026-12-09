// 1. Write a function describe(value: string | number | boolean) that prints:
//      string  → "Text with <length> letters"
//      number  → "Number doubled is <value * 2>"
//      boolean → "Boolean is <value>"
//    (use typeof)
//
// 2. Create two types:
//      Bike = { wheels: number; pedal: () => void }
//      Car  = { wheels: number; drive: () => void }
//    Write a function move(v: Bike | Car) that calls pedal() or drive().
//    (use "in")
//
// 3. Call both functions with test values and print the results.


function describe(value: string | number | boolean) {
    switch (typeof value) {
        case "string":
            return `Text with ${value.length} letters`;
        case "number":
            return `Number doubled is ${value * 2}`;
        case "boolean":
            return `Boolean is ${value}`;
    }
}

console.log(describe("happy"));   // Text with 5 letters
console.log(describe(21));        // Number doubled is 42
console.log(describe(true));      // Boolean is true

type Bike = { wheels: number; pedal: () => void };
type Car  = { wheels: number; drive: () => void };

function move(v: Bike | Car) {
    if ("pedal" in v) {
        v.pedal();        // v is Bike here
    } else {
        v.drive();        // v is Car here
    }
}

const myBike: Bike = {
    wheels: 2,
    pedal: () => console.log("Pedalling the bike ")
};

const myCar: Car = {
    wheels: 4,
    drive: () => console.log("Driving the car ")
};

move(myBike);
move(myCar);