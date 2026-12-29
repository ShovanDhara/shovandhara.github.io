var e=`// Problem: Memoize
// Cache a function's result for the same arguments.
//
// Example:
//   const add = memoize((a, b) => a + b);
//   add(1, 2); // computes
//   add(1, 2); // returns cached 3
//
// How it works:
// Turn the argument list into a string key. If that key is already in the Map,
// return the stored result instead of calling \`fn\` again.

/**
 * Returns a memoized version of \`fn\`.
 * Repeated calls with the same arguments reuse the cached result.
 */
function memoize(fn) {
  // Maps a serialized argument list to the previously computed result.
  const cache = new Map();

  return function (...args) {
    // JSON.stringify is a simple cache key for primitive arguments.
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    // First time seeing these arguments, so compute and store the result.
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
console.log([add(1, 2), add(1, 2), add(2, 3)]); // [3, 3, 5]
`;export{e as default};
//# sourceMappingURL=Memoize-YWD4lP5I.js.map