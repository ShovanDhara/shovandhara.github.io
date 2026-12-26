var e=`// Problem: Throttle
// Run the function at most once every \`wait\` milliseconds.
//
// Example:
//   const log = throttle(() => console.log('tick'), 100);
//   log(); log(); log();
//   // only the first call runs immediately

function throttle(fn, wait) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= wait) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const calls = [];
const log = throttle((n) => calls.push(n), 100);

log(1);
log(2);
log(3);

console.log('Input');
console.log([1, 2, 3]);
console.log('Output');
console.log(calls);
`;export{e as default};
//# sourceMappingURL=Throttle-B-Utw1r4.js.map