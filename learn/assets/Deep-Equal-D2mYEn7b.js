var e=`// Problem: Deep equal
// Compare two values, including nested objects and arrays.
//
// Example:
//   deepEqual({ a: 1 }, { a: 1 }) → true
//   deepEqual({ a: 1 }, { a: 2 }) → false
//
// How it works:
// Same reference or same primitive → equal.
// Objects must have the same keys, and each nested value must also be equal.

/**
 * Returns true when \`a\` and \`b\` have the same nested structure and values.
 */
function deepEqual(a, b) {
  // Covers identical primitives and the same object reference.
  if (a === b) return true;

  // After the === check, null or a non-object cannot match.
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  // Every key on \`a\` must exist on \`b\` with a deeply equal value.
  return keysA.every((key) => deepEqual(a[key], b[key]));
}

const same = [
  { a: 1, b: [2] },
  { a: 1, b: [2] },
];
const different = [{ a: 1 }, { a: 2 }];

console.log('Input');
console.log({ same, different });
console.log('Output');
console.log({
  same: deepEqual(same[0], same[1]),
  different: deepEqual(different[0], different[1]),
}); // { same: true, different: false }
`;export{e as default};
//# sourceMappingURL=Deep-Equal-D2mYEn7b.js.map