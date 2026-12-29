var e=`// Problem: Deferred
// Create a Promise whose resolve/reject can be called from outside.
//
// Example:
//   const d = createDeferred();
//   d.resolve('ok');
//   await d.promise → 'ok'
//
// How it works:
// A normal Promise hides resolve/reject inside the executor.
// Save those functions in outer variables and return them with the promise.

/**
 * Creates a Promise plus the functions that settle it later.
 */
function createDeferred() {
  let resolve;
  let reject;

  // The executor runs immediately and gives us the settle functions.
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  // The caller can now resolve or reject from anywhere.
  return { promise, resolve, reject };
}

const deferred = createDeferred();

// Settle the promise from outside the original executor.
deferred.resolve('ready');

console.log('Input');
console.log('resolve("ready")');
console.log('Output');
console.log(await deferred.promise); // "ready"
`;export{e as default};
//# sourceMappingURL=Create-Deferred-BunSC5A1.js.map