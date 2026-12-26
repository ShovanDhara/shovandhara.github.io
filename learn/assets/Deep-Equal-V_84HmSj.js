var e=`// Problem: Deep equal
// Compare two values, including nested objects and arrays.
//
// Example:
//   deepEqual({ a: 1 }, { a: 1 }) → true
//   deepEqual({ a: 1 }, { a: 2 }) → false

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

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
});
`;export{e as default};
//# sourceMappingURL=Deep-Equal-V_84HmSj.js.map