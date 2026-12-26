var e=`// Problem: Microtask vs macrotask
// Promises run before setTimeout.
//
// Expected order:
//   1. sync
//   2. promise
//   3. timeout

const order = [];

order.push('1. sync');

void Promise.resolve().then(() => {
  order.push('2. promise');
});

await new Promise((resolve) => {
  setTimeout(() => {
    order.push('3. timeout');
    resolve();
  }, 0);
});

console.log('Input');
console.log(['sync log', 'promise log', 'timeout log']);
console.log('Output');
console.log(order);
`;export{e as default};
//# sourceMappingURL=Microtask-Macrotask-rHgIFijy.js.map