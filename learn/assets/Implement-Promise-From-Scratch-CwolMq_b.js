var e=`// Problem: Promise
// Build a tiny Promise with then().
// then callbacks run later, after the current code finishes.

class MyPromise {
  constructor(executor) {
    this.state = 'pending';
    this.value = undefined;
    this.handlers = [];

    const resolve = (value) => {
      if (this.state !== 'pending') return;
      this.state = 'fulfilled';
      this.value = value;
      this.handlers.forEach((handler) => handler());
    };

    executor(resolve);
  }

  then(onFulfilled) {
    return new MyPromise((resolve) => {
      const run = () => queueMicrotask(() => resolve(onFulfilled(this.value)));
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

await new Promise((resolve) => setTimeout(resolve, 0));

console.log('Input');
console.log({ start: 2, next: 'multiply by 3' });
console.log('Output');
console.log(output);
`;export{e as default};
//# sourceMappingURL=Implement-Promise-From-Scratch-CwolMq_b.js.map