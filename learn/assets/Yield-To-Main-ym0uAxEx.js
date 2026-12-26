var e=`// Problem: Yield to main
// Pause a long loop so the browser can paint and handle clicks.
//
// Example:
//   for each chunk of work:
//     do a bit of work
//     await yieldToMain()

function yieldToMain() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function processItems(items) {
  const processed = [];

  for (let i = 0; i < items.length; i++) {
    processed.push(items[i]);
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
console.log(await processItems(input));
`;export{e as default};
//# sourceMappingURL=Yield-To-Main-ym0uAxEx.js.map