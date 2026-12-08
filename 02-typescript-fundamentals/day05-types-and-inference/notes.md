
# Day 1 – Type Annotations and Type Inference

## What I learned

### 1. Type Annotations
- Type annotations explicitly define the type of a variable.
- Syntax: `let variableName: type = value;`
- Common primitive types:
  - `string` – stores text.
  - `number` – stores numbers.
  - `boolean` – stores true or false.

### 2. Type Inference
- TypeScript automatically identifies the type from the assigned value.
- We don't need to specify the type explicitly when TypeScript can infer it.

Example:
```typescript
let age = 25;
```
TypeScript automatically understands that age is a number.

### 3. Reassigning Values
- We can change a variable's value if the new value matches its inferred or declared type.
- Assigning a different type causes a TypeScript error.


### 1. Primitive Types

Primitive types store basic values.

- `string` – Stores text.
- `number` – Stores numbers, including decimals.
- `boolean` – Stores true or false.
- `bigint` – Stores very large integers.
- `symbol` – Creates unique identifiers.

### 2. Object Types

Objects store multiple related values using properties.

Example:

```typescript
let employee = {
    name: "Binuja",
    age: 25,
    department: "cs",
    isActive: true
};
```

### 3. Accessing Object Properties

We use dot notation to access object properties.

```typescript
console.log(employee.name);
console.log(employee.age);
```

### 4. Type Inference in Objects

TypeScript automatically identifies the types of object properties from their initial values.

Example:
- `name` is a string.
- `age` is a number.
- `isActive` is a boolean.

### Arrays
- Arrays store multiple values in a single variable.
- string[] – Array of strings.
- number[] – Array of numbers.
- Array indexing starts from 0.
- push() – Adds an element to the end.
- pop() – Removes the last element.
- length – Returns the number of elements.
- We can update elements using their index.

### Tuples
- Tuples store multiple values with fixed types and positions.
- Each position has a specific data type.
- The order of values matters.

## Structural Typing
Structural typing is a feature in TypeScript where types are checked based on the structure (properties and their data types) of an object, rather than the name of the interface or type

### Interface

An interface defines the structure of an object using the interface keyword.
interface Employee {
    name: string;
    age: number;
}

### Type Alias
A type alias creates a custom name for a type using the type keyword.
type Employee = {
    name: string;
    age: number;
};

### Optional Members (?)
A ? makes a property optional. It is not mandatory when creating an object.
interface Employee {
    name: string;
    email?: string;
}

### Readonly Members (readonly)
A readonly property can be assigned during object creation but cannot be modified later.


