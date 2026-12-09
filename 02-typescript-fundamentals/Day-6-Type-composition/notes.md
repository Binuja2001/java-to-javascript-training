### Union Types
- Union types allow a variable to accept multiple types.
- We use the | symbol.
- | means OR.
- Union types can be used with variables, functions and arrays.

let id: number | string;


### Intersection Type
An Intersection Type allows us to combine multiple types into one type.
- Intersection (&) means AND.

### A literal type 
A literal type allows only one exact value, not every value of a general type.

## Discriminated Unions
- A discriminated union is a union of object types that share one common property with a different literal value in each type.
- That common property is called the discriminant (or tag), e.g. `kind`, `status`, `method`.
- Checking the tag with `===` or `switch` tells TypeScript which type it is. This is called narrowing.
- After narrowing, you can only use the properties of that specific type.
- Example:
  type Card = { method: "card"; cardNumber: string };
  type UPI  = { method: "upi";  upiId: string };
  type Payment = Card | UPI;


  ## Type Narrowing
- Narrowing means TypeScript works out a more specific type inside a block after you check a value.
- It is needed with union types, because you can only use methods that exist on every type in the union.
- Hover over a variable inside an if/case block in VS Code to see its narrowed type.

### 1. typeof narrowing (for primitives)
- Use typeof to check string, number, boolean.
- typeof returns text, so compare it with quotes: typeof x === "string"
- Example:
  if (typeof id === "string") { id.toUpperCase(); }
- It also works with switch: switch (typeof value) { case "string": ... }

### 2. Equality narrowing (===)
- Use === to check literal values.
- Example: if (status === "success") { ... }

### 3. in narrowing (for objects)
- Use "property" in object to check if an object has a property.
- The property name goes in quotes.
- Useful when object types have different properties but no tag.
- Example:
  if ("pedal" in v) { v.pedal(); } else { v.drive(); }

### 4. Truthiness narrowing
- if (x) removes null, undefined and "" (empty string).
- Example: if (name) { name.toUpperCase(); }

### 5. instanceof narrowing (for classes)
- Use instanceof for class objects like Date or Error.
- Example: if (value instanceof Date) { value.getFullYear(); }

### 6. Discriminated union narrowing
- Check the tag property with switch or ===.
- Example: switch (p.method) { case "card": ... }


## Type Predicates (Custom Type Guards)
- A type predicate is a function that checks a type and tells TypeScript the answer.
- Return type is written as: paramName is Type
- If the function returns true, TypeScript knows the value is that type.
- With a plain `boolean` return type, TypeScript does NOT narrow (it only sees true/false).
- The name before `is` must match the parameter name.
- Example:
  function isStudent(p: Student | Teacher): p is Student {
      return "rollNo" in p;
  }
  if (isStudent(p)) { p.rollNo; }   // p is Student here
- Use it to reuse a check in many places instead of writing it again and again.
- Very useful with arrays: people.filter(isStudent) gives Student[]


### ## TypeScript – Any vs Unknown

### Any
- Accepts any type of value.
- Disables TypeScript type checking.
- Allows direct method calls and operations.
- Can cause runtime errors.

### Unknown
- Accepts any type of value.
- Requires type checking before performing operations.
- Safer than `any`.
- Commonly used when receiving data from APIs.

### Type Narrowing
- Use `typeof` to check the actual type.
- TypeScript identifies the type inside conditional blocks.
- Allows safe operations on values.

### Key Difference
- `any` – No type checking.
- `unknown` – Type checking is required.
