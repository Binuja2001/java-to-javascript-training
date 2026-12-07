# Day 4 – Asynchronous JavaScript

## 1. Promises

A Promise is an object that represents the eventual success or failure of an asynchronous operation.

**Three states:**
- Pending – Initial state.
- Fulfilled – Operation completed successfully.
- Rejected – Operation failed.

### Creating a Promise

```javascript
const promise = new Promise((resolve, reject) => {
    resolve("Success");
});
```

### Promise methods
- `.then()` – Handles successful results.
- `.catch()` – Handles errors.
- `.finally()` – Executes after the Promise settles.

### Promise.resolve() and Promise.reject()

- `Promise.resolve(value)` creates an already-fulfilled Promise.
- `Promise.reject(error)` creates an already-rejected Promise.

## 2. Promise.all()

- Accepts an array of Promises.
- Waits for all Promises to fulfill.
- Returns results as an array in the original order.
- Rejects if any Promise rejects.

```javascript
Promise.all([first, second])
    .then(results => console.log(results))
    .catch(error => console.log(error));
```

## 3. Promise.allSettled()

- Waits for all Promises to settle.
- Returns the result of every Promise, whether fulfilled or rejected.
- Does not reject just because one of the input Promises rejects.

Result statuses:
- `fulfilled` – Successful Promise.
- `rejected` – Failed Promise.

## 4. Async/Await

- `async` makes a function return a Promise.
- `await` waits for a Promise to settle inside an async function.
- It makes asynchronous code easier to read.

```javascript
async function getData() {
    const result = await fetchData();
    console.log(result);
}
```

## 5. Error Propagation

Error propagation means an error travels from the function where it occurs to its caller until it is handled.

Important keywords:
- `try` – Contains code that might throw an error.
- `throw` – Throws an error.
- `catch` – Handles the error.

In an async function, a thrown error makes the returned Promise rejected.

## 6. Microtasks vs Tasks (Macrotasks)

**Microtasks:**
- Promise `.then()`
- Promise `.catch()`
- Promise `.finally()`
- `queueMicrotask()`

**Tasks (Macrotasks):**
- `setTimeout()`
- `setInterval()`

Execution order:
1. Synchronous code.
2. Microtasks.
3. Tasks (macrotasks).

Microtasks execute before the next task.

## 7. ES Modules – Import and Export

ES Modules allow us to split JavaScript code into multiple files and reuse functions, variables, and classes.

### Named Export

```javascript
export function add(a, b) {
    return a + b;
}
```

Import:

```javascript
import { add } from "./math.js";
```

Multiple named exports can be imported from one file.

### Default Export

```javascript
export default function greet() {
    console.log("Hello");
}
```

Import:

```javascript
import greet from "./greet.js";
```

**Difference:**
- Named export uses curly braces `{}` when importing.
- Default export does not require curly braces.
- A module can have multiple named exports but only one default export.

