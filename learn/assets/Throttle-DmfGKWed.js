var e=`// Problem: Throttle
// Run the function at most once every \`wait\` milliseconds.
//
// Example:
//   const log = throttle(() => console.log('tick'), 100);
//   log(); log(); log();
//   // only the first call runs immediately
//
// How it works:
// Remember the last time \`fn\` ran. Extra calls inside the wait window are ignored.

/**
 * Returns a throttled version of \`fn\`.
 * The first call runs right away. Later calls wait until \`wait\` ms have passed.
 */
function throttle(fn, wait) {
  // Timestamp of the last successful run. Starts at 0 so the first call is allowed.
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    // Run only when enough time has passed since the last accepted call.
    if (now - lastCall >= wait) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const calls = [];
const log = throttle((n) => calls.push(n), 100);

// These three calls happen immediately, so only the first one runs.
log(1);
log(2);
log(3);

console.log('Input');
console.log([1, 2, 3]);
console.log('Output');
console.log(calls); // [1]
`;export{e as default};
//# sourceMappingURL=Throttle-DmfGKWed.js.map