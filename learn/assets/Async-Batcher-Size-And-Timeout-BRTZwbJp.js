var e=`// Problem: Async batcher
// Collect items and flush when the batch is full, or after a timeout.
//
// Example:
//   batcher.push(1); batcher.push(2);
//   after maxSize or maxWait, process the batch

function createBatcher({ maxSize, maxWait, processBatch }) {
  let items = [];
  let timer;

  function flush() {
    if (items.length === 0) return;
    const batch = items;
    items = [];
    clearTimeout(timer);
    processBatch(batch);
  }

  return {
    push(item) {
      items.push(item);
      if (items.length >= maxSize) flush();
      else {
        clearTimeout(timer);
        timer = setTimeout(flush, maxWait);
      }
    },
    flush,
  };
}

const batches = [];
const batcher = createBatcher({
  maxSize: 3,
  maxWait: 40,
  processBatch: (batch) => batches.push(batch),
});

const input = [1, 2, 3, 4];
for (const item of input) batcher.push(item);
await new Promise((resolve) => setTimeout(resolve, 60));

console.log('Input');
console.log({ items: input, maxSize: 3, maxWait: 40 });
console.log('Output');
console.log(batches);
`;export{e as default};
//# sourceMappingURL=Async-Batcher-Size-And-Timeout-BRTZwbJp.js.map