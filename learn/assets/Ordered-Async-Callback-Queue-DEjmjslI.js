var e=`// Problem: Ordered async callbacks
// Async work can finish out of order. Fire callbacks in the order they were started.
//
// Example:
//   start A (slow), then B (fast)
//   B finishes first, but A’s callback still runs first

function createOrderedQueue() {
  let nextId = 0;
  let nextToRun = 0;
  const finished = new Map();

  return function run(task, callback) {
    const id = nextId++;

    task().then((result) => {
      finished.set(id, result);

      while (finished.has(nextToRun)) {
        callback(finished.get(nextToRun));
        finished.delete(nextToRun);
        nextToRun++;
      }
    });
  };
}

function delay(value, ms) {
  return () => new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const output = [];
const run = createOrderedQueue();
run(delay('A', 40), (value) => output.push(value));
run(delay('B', 10), (value) => output.push(value));

await new Promise((resolve) => setTimeout(resolve, 60));

console.log('Input');
console.log(['A (slow)', 'B (fast)']);
console.log('Output');
console.log(output);
`;export{e as default};
//# sourceMappingURL=Ordered-Async-Callback-Queue-DEjmjslI.js.map