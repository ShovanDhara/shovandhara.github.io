var e=`// Problem: Deep clone
// Copy an object so nested objects are not shared.
//
// Example:
//   const copy = deepClone({ user: { name: 'Ada' } });
//   copy.user.name = 'Lin';
//   original stays 'Ada'
//
// How it works:
// Primitives are copied by value. Arrays and objects are walked recursively
// so every nested level gets a new container.

/**
 * Returns a deep copy of \`value\`.
 */
function deepClone(value) {
  // null and primitives do not need a new container.
  if (value === null || typeof value !== 'object') return value;

  // Clone each array item independently.
  if (Array.isArray(value)) return value.map(deepClone);

  const copy = {};
  for (const key of Object.keys(value)) {
    // Recurse so nested objects are not shared with the original.
    copy[key] = deepClone(value[key]);
  }
  return copy;
}

const input = { user: { name: 'Ada' }, tags: ['js'] };
const copy = deepClone(input);

// Mutating the copy must not change the original object.
copy.user.name = 'Lin';
copy.tags.push('ts');

console.log('Input');
console.log(input);
console.log('Output');
console.log(copy); // { user: { name: "Lin" }, tags: ["js", "ts"] }
`;export{e as default};
//# sourceMappingURL=Deep-Clone-CDcIBxp9.js.map