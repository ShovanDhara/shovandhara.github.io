var e=`// Problem: Flatten a nested array
// Turn [1, [2, [3]]] into [1, 2, 3].
//
// Example:
//   flatten([1, [2, [3, 4]], 5]) → [1, 2, 3, 4, 5]

function flatten(arr) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }

  return result;
}

const input = [1, [2, [3, 4]], 5];

console.log('Input');
console.log(input);
console.log('Output');
console.log(flatten(input));
`;export{e as default};
//# sourceMappingURL=Flatten-Nested-Array-cSU_ZUi7.js.map