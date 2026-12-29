var e=`// Problem: Ordered async callbacks
// Async work can finish out of order. Fire callbacks in the order they were started.
//
// Example:
//   start A (slow), then B (fast)
//   B finishes first, but A’s callback still runs first
//
// How it works:
// Give each task an increasing id. Store finished results by id.
// Only run callbacks when the next expected id is ready.

/**
 * Returns a runner that keeps callback order, even if tasks finish early.
 */
function createOrderedQueue() {
  let nextId = 0;

  // The next callback that is allowed to run.
  let nextToRun = 0;

  // Finished results waiting for earlier tasks.
  const finished = new Map();

  return function run(task, callback) {
    const id = nextId++;

    task().then((result) => {
      finished.set(id, result);

      // Drain every result that is now next in line.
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
console.log(output); // ["A", "B"]
`;export{e as default};
//# sourceMappingURL=Ordered-Async-Callback-Queue-garCZNio.js.map