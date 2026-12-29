var e=`// Problem: Flatten a nested array
// Turn [1, [2, [3]]] into [1, 2, 3].
//
// Example:
//   flatten([1, [2, [3, 4]], 5]) → [1, 2, 3, 4, 5]
//
// How it works:
// Walk the array. If an item is itself an array, flatten it recursively.
// Otherwise copy the item into the result.

/**
 * Flattens nested arrays of any depth into one list.
 */
function flatten(arr) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      // Nested array: flatten it first, then append those values.
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

const input = [1, [2, [3, 4]], 5];

console.log('Input');
console.log(input);
console.log('Output');
console.log(flatten(input)); // [1, 2, 3, 4, 5]
`;export{e as default};
//# sourceMappingURL=Flatten-Nested-Array-CamgEv-7.js.map