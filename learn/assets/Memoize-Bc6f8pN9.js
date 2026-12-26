var e=`// Problem: Memoize
// Cache a function's result for the same arguments.
//
// Example:
//   const add = memoize((a, b) => a + b);
//   add(1, 2); // computes
//   add(1, 2); // returns cached 3

function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const add = memoize((a, b) => a + b);

console.log('Input');
console.log([
  [1, 2],
  [1, 2],
  [2, 3],
]);
console.log('Output');
console.log([add(1, 2), add(1, 2), add(2, 3)]);
`;export{e as default};
//# sourceMappingURL=Memoize-Bc6f8pN9.js.map