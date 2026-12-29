var e=`// Problem: Async batcher
// Collect items and flush when the batch is full, or after a timeout.
//
// Example:
//   batcher.push(1); batcher.push(2);
//   after maxSize or maxWait, process the batch
//
// How it works:
// push() stores the item. A full batch flushes immediately.
// Otherwise a timer flushes whatever has arrived after maxWait.

/**
 * Groups items by size or by waiting time.
 */
function createBatcher({ maxSize, maxWait, processBatch }) {
  let items = [];
  let timer;

  function flush() {
    if (items.length === 0) return;

    // Take the current batch and reset so new items start a fresh group.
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
        // Restart the wait timer after every item that does not fill the batch.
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

// 1,2,3 flush because the batch is full. 4 waits for the timeout.
await new Promise((resolve) => setTimeout(resolve, 60));

console.log('Input');
console.log({ items: input, maxSize: 3, maxWait: 40 });
console.log('Output');
console.log(batches); // [[1, 2, 3], [4]]
`;export{e as default};
//# sourceMappingURL=Async-Batcher-Size-And-Timeout-Crx3aI0g.js.map