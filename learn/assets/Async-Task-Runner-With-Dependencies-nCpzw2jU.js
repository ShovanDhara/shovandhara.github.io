var e=`// Problem: Task runner with dependencies
// Run tasks in parallel when they do not depend on each other.
// A task waits until its dependencies finish.
//
// Example:
//   A and B can run together
//   C waits for A and B
//
// How it works:
// Starting every task at once is fine because each task first awaits its deps.
// A Map remembers finished tasks so the same dependency is not run twice.

/**
 * Runs tasks after their dependencies. Returns the finish order.
 */
async function runTasks(tasks) {
  const done = new Map();
  const order = [];

  async function run(id) {
    // Reuse a task that already finished.
    if (done.has(id)) return done.get(id);

    const task = tasks[id];

    // Wait for every dependency before running this task.
    await Promise.all(task.deps.map(run));
    order.push(id);
    const result = task.run();
    done.set(id, result);
    return result;
  }

  await Promise.all(Object.keys(tasks).map(run));
  return order;
}

const input = {
  A: { deps: [], run: () => 'A' },
  B: { deps: [], run: () => 'B' },
  C: { deps: ['A', 'B'], run: () => 'C' },
};

console.log('Input');
console.log({ A: [], B: [], C: ['A', 'B'] });
console.log('Output');
console.log(await runTasks(input)); // ["A", "B", "A", "B", "C"]
`;export{e as default};
//# sourceMappingURL=Async-Task-Runner-With-Dependencies-nCpzw2jU.js.map