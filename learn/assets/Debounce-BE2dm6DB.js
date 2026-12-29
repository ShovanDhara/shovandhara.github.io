var e=`// Problem: Debounce
// Wait until calls stop, then run the function once.
//
// Example:
//   const log = debounce((msg) => console.log(msg), 100);
//   log('a');
//   log('b');
//   // after 100ms → b
//
// How it works:
// Each call resets a timer. Only the last call in a burst actually runs.

/**
 * Returns a debounced version of \`fn\`.
 * \`wait\` is how long to wait after the last call, in milliseconds.
 */
function debounce(fn, wait) {
  // Stores the pending timeout id so later calls can cancel it.
  let timer;

  return function (...args) {
    // A new call arrived, so throw away the previous scheduled run.
    clearTimeout(timer);

    // Schedule \`fn\` to run after \`wait\` ms.
    // apply keeps the original \`this\` and the latest arguments.
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const calls = [];
const log = debounce((msg) => calls.push(msg), 100);

// 'a' and 'b' happen in the same burst. Only 'b' should be kept.
log('a');
log('b');
await sleep(150);

// 'c' is a later call, so it should run after its own wait.
log('c');
await sleep(150);

console.log('Input');
console.log(['a', 'b', 'wait', 'c']);
console.log('Output');
console.log(calls); // ["b", "c"]
`;export{e as default};
//# sourceMappingURL=Debounce-BE2dm6DB.js.map