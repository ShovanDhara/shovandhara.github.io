var e=`// Problem: Promise
// Build a tiny Promise with then().
// then callbacks run later, after the current code finishes.
//
// How it works:
// The promise starts pending. resolve() stores the value and runs queued handlers.
// then() always returns a new promise, and its callback runs in a microtask.

/**
 * Minimal Promise that supports resolve and chained then().
 */
class MyPromise {
  constructor(executor) {
    this.state = 'pending';
    this.value = undefined;

    // then() callbacks waiting for this promise to fulfill.
    this.handlers = [];

    const resolve = (value) => {
      // A promise can settle only once.
      if (this.state !== 'pending') return;
      this.state = 'fulfilled';
      this.value = value;

      // Wake every then() that was registered while we were pending.
      this.handlers.forEach((handler) => handler());
    };

    executor(resolve);
  }

  /**
   * Runs \`onFulfilled\` after this promise resolves.
   * Returns a new promise for the callback result.
   */
  then(onFulfilled) {
    return new MyPromise((resolve) => {
      const run = () => queueMicrotask(() => resolve(onFulfilled(this.value)));

      // If we already have a value, schedule the callback now.
      // Otherwise wait until resolve() runs.
      if (this.state === 'fulfilled') run();
      else this.handlers.push(run);
    });
  }
}

let output;
new MyPromise((resolve) => resolve(2))
  .then((value) => value * 3)
  .then((value) => {
    output = value;
  });

// Wait a tick so the microtask chain can finish before we print.
await new Promise((resolve) => setTimeout(resolve, 0));

console.log('Input');
console.log({ start: 2, next: 'multiply by 3' });
console.log('Output');
console.log(output); // 6
`;export{e as default};
//# sourceMappingURL=Implement-Promise-From-Scratch-Do10821W.js.map