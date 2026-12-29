var e=`// Problem: Task queue
// Run async tasks, but keep at most \`limit\` running at once.
//
// Example:
//   const queue = new TaskQueue(2);
//   queue.add(() => fetch('/a'));
//
// How it works:
// add() stores the task and tries to start work.
// When a task finishes, running decreases and the next waiting task starts.

/**
 * Runs async tasks with a concurrency limit.
 */
class TaskQueue {
  constructor(limit) {
    this.limit = limit;
    this.running = 0;
    this.queue = [];
  }

  /**
   * Queues a task and returns a promise for its result.
   */
  add(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this.runNext();
    });
  }

  /**
   * Starts waiting tasks until the concurrency limit is reached.
   */
  runNext() {
    while (this.running < this.limit && this.queue.length > 0) {
      const { task, resolve, reject } = this.queue.shift();
      this.running++;

      void Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => {
          // Free a slot, then try to start the next queued task.
          this.running--;
          this.runNext();
        });
    }
  }
}

function wait(label, ms) {
  return () =>
    new Promise((resolve) => {
      setTimeout(() => resolve(label), ms);
    });
}

const input = ['a', 'b', 'c'];
const queue = new TaskQueue(2);
const output = await Promise.all(input.map((label) => queue.add(wait(label, 30))));

console.log('Input');
console.log({ tasks: input, limit: 2 });
console.log('Output');
console.log(output); // ["a", "b", "c"]
`;export{e as default};
//# sourceMappingURL=Task-Queue-Cjz709gk.js.map