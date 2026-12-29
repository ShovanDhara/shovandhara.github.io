var e=`// Problem: Yield to main
// Pause a long loop so the browser can paint and handle clicks.
//
// Example:
//   for each chunk of work:
//     do a bit of work
//     await yieldToMain()
//
// How it works:
// setTimeout(..., 0) schedules a macrotask. Awaiting it lets the browser
// finish the current work, paint, and then continue the loop.

/**
 * Gives control back to the browser for one turn of the event loop.
 */
function yieldToMain() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Processes items, yielding after every two items.
 */
async function processItems(items) {
  const processed = [];

  for (let i = 0; i < items.length; i++) {
    processed.push(items[i]);

    // After a small chunk, pause so the page stays responsive.
    if ((i + 1) % 2 === 0) {
      await yieldToMain();
    }
  }

  return processed;
}

const input = ['a', 'b', 'c', 'd'];

console.log('Input');
console.log(input);
console.log('Output');
console.log(await processItems(input)); // ["a", "b", "c", "d"]
`;export{e as default};
//# sourceMappingURL=Yield-To-Main-Dhe7zy0B.js.map