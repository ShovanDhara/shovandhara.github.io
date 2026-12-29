var e=`// Problem: Microtask vs macrotask
// Promises run before setTimeout.
//
// Expected order:
//   1. sync
//   2. promise
//   3. timeout
//
// How it works:
// Synchronous code runs first. Then the microtask queue (Promises) drains.
// Only after that does the browser run macrotasks such as setTimeout.

const order = [];

// This runs immediately, as normal synchronous code.
order.push('1. sync');

// Promise callbacks are microtasks, so they run before any timer.
void Promise.resolve().then(() => {
  order.push('2. promise');
});

// setTimeout is a macrotask. Await it so the demo can print the final order.
await new Promise((resolve) => {
  setTimeout(() => {
    order.push('3. timeout');
    resolve();
  }, 0);
});

console.log('Input');
console.log(['sync log', 'promise log', 'timeout log']);
console.log('Output');
console.log(order); // ["1. sync", "2. promise", "3. timeout"]
`;export{e as default};
//# sourceMappingURL=Microtask-Macrotask-B-Wn1Jee.js.map