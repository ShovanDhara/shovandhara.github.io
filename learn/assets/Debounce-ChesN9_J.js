var e=`// Problem: Debounce
// Wait until calls stop, then run the function once.
//
// Example:
//   const log = debounce((msg) => console.log(msg), 100);
//   log('a');
//   log('b');
//   // after 100ms → b

function debounce(fn, wait) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const calls = [];
const log = debounce((msg) => calls.push(msg), 100);

log('a');
log('b');
await sleep(150);
log('c');
await sleep(150);

console.log('Input');
console.log(['a', 'b', 'wait', 'c']);
console.log('Output');
console.log(calls);
`;export{e as default};
//# sourceMappingURL=Debounce-ChesN9_J.js.map