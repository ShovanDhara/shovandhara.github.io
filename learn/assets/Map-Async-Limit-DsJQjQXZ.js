var e=`// Problem: mapAsyncLimit
// Like Promise.all, but run at most \`limit\` promises at a time.
// Keep results in the original order.
//
// Example:
//   await mapAsyncLimit([1, 2, 3], fetchItem, 2)
//
// How it works:
// Start \`limit\` workers. Each worker takes the next unused index,
// waits for that mapper call, and stores the result at the same index.

/**
 * Maps over \`items\` with at most \`limit\` async calls in flight.
 */
async function mapAsyncLimit(items, mapper, limit) {
  const results = Array.from({ length: items.length });
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      // Claim the next index before awaiting, so workers do not collide.
      const index = nextIndex++;
      results[index] = await mapper(items[index], index);
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, worker);
  await Promise.all(workers);
  return results;
}

const input = [1, 2, 3, 4];
const results = await mapAsyncLimit(input, async (n) => n * 2, 2);

console.log('Input');
console.log({ items: input, limit: 2 });
console.log('Output');
console.log(results); // [2, 4, 6, 8]
`;export{e as default};
//# sourceMappingURL=Map-Async-Limit-DsJQjQXZ.js.map