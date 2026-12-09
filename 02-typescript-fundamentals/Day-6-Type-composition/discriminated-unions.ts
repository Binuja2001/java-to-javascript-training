// 1. Create three types for payment methods:
//    - Card:   method: "card",  cardNumber: string
//    - UPI:    method: "upi",   upiId: string
//    - upiId: string:   method: "cash",  amount: number
// 2. Combine them into a union type called Payment.
// 3. Write a function processPayment(p: Payment) that prints:
//      card → "Paying with card: <cardNumber>"
//      upi  → "Paying with UPI: <upiId>"
//      cash → "Paying cash: <amount>"
// 4. Create one object of each type and call the function with all three.


type Card = {
    method :"card";
    cardNumber: string;
}
type UPI={
    method : "upi";
    upiId: string
}
type Cash={
    method: "cash";
    amount: number;
}
type Payment = Card | UPI | Cash;

function processPayment(p: Payment){
    switch(p.method){
        case  "card":
            return `Paying with card: ${p.cardNumber}` ;
            case "upi": 
                return `Paying with UPI ${p.upiId}:`;
                case "cash": 
                return `Paying cash: ${p.amount}`;

    } 
    
}
const p1 : Payment={
        method:"card",
        cardNumber :"899877766"
    };
    const p2 : Payment={
        method : "upi",
        upiId : "hgggggd",
        
    }
const p3 : Payment={
        method : "cash",
        amount : 98777
        
    }

    console.log(processPayment(p1));
console.log(processPayment(p2));
console.log(processPayment(p3));
