var e=`// Problem: Deferred
// Create a Promise whose resolve/reject can be called from outside.
//
// Example:
//   const d = createDeferred();
//   d.resolve('ok');
//   await d.promise → 'ok'

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const deferred = createDeferred();
deferred.resolve('ready');

console.log('Input');
console.log('resolve("ready")');
console.log('Output');
console.log(await deferred.promise);
`;export{e as default};
//# sourceMappingURL=Create-Deferred-Bc_f0ZjW.js.map