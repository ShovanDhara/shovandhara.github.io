var e=`// Problem: Async memoize
// Cache async results. If the same call is already running, reuse that promise.
//
// Example:
//   const load = memoizeAsync(fetchUser);
//   load(1); load(1); // fetchUser runs once
//
// How it works:
// Store the promise itself, not only the resolved value.
// A second call with the same arguments returns the in-flight promise.

/**
 * Memoizes an async function and dedupes overlapping calls.
 */
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }

    // Cache the promise immediately so a second call can reuse it.
    const promise = fn(...args);
    cache.set(key, promise);
    return promise;
  };
}

let fetches = 0;
const loadUser = memoizeAsync(async (id) => {
  fetches += 1;
  return { id, name: 'Ada' };
});

console.log('Input');
console.log([1, 1]);
console.log('Output');
console.log({
  first: await loadUser(1),
  second: await loadUser(1),
  fetches,
}); // { first: { id: 1, name: "Ada" }, second: { id: 1, name: "Ada" }, fetches: 1 }
`;export{e as default};
//# sourceMappingURL=Async-Memoizer-Inflight-Dedupe-yUT_HjWP.js.map