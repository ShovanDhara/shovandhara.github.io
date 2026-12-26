var e=`// Problem: Task queue
// Run async tasks, but keep at most \`limit\` running at once.
//
// Example:
//   const queue = new TaskQueue(2);
//   queue.add(() => fetch('/a'));

class TaskQueue {
  constructor(limit) {
    this.limit = limit;
    this.running = 0;
    this.queue = [];
  }

  add(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this.runNext();
    });
  }

  runNext() {
    while (this.running < this.limit && this.queue.length > 0) {
      const { task, resolve, reject } = this.queue.shift();
      this.running++;
      void Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => {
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
console.log(output);
`;export{e as default};
//# sourceMappingURL=Task-Queue-ZVX-93zI.js.map