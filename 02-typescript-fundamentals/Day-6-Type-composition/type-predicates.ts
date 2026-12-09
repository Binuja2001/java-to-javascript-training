// 1. Create two types:
//      Admin = { name: string; role: "admin"; permissions: string[] }
//      User  = { name: string; role: "user" }
//
// 2. Create a union type:
//      Person = Admin | User
//
// 3. Write a type predicate function:
//      isAdmin(p: Person): p is Admin
//    It should return true when p.role is "admin".
//
// 4. Write a function showInfo(p: Person) that prints:
//      admin → "<name> is an admin with permissions: <permissions>"
//      user  → "<name> is a normal user"
//    Use isAdmin(p) inside the if.
//
// 5. Create one Admin object and one User object.
//    Call showInfo() with both.
export {};

type Admin = {
    name: string;
    role: "admin";
    permissions: string[];
};

type User = {
    name: string;
    role: "user";
};

type Person = Admin | User;

function isAdmin(p: Person): p is Admin {
    return p.role === "admin";
}

function showInfo(p: Person) {
    if (isAdmin(p)) {
        console.log(`${p.name} is an admin with permissions: ${p.permissions}`);
    } else {
        console.log(`${p.name} is a normal user`);
    }
}

const a: Person = { name: "Binuja", role: "admin", permissions: ["read", "write", "delete"] };
const u: Person = { name: "Ravi", role: "user" };

showInfo(a);
showInfo(u);