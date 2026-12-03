# Shallow Copy vs Deep Copy

- Shallow copy creates a new outer object.
- Nested objects are still shared.
- Deep copy creates independent nested objects.
- Spread operator creates a shallow copy.
- structuredClone() creates a deep copy
  of supported values.

# Immutability

- Immutability means not modifying original data.
- Create new objects or arrays when updating data.
- Use spread, map(), and filter().
- const does not make objects immutable.
- Object.freeze() is shallow by default.

# Optional Chaining

- Operator: ?.
- Safely accesses nested properties.
- Returns undefined if the checked value
  is null or undefined.
- Useful when handling API responses.

# Nullish Coalescing

- Operator: ??
- Provides a default value for null
  or undefined.
- Unlike ||, it preserves 0, false,
  and empty strings.

# Important Difference

- || checks all falsy values.
- ?? checks only null and undefined.