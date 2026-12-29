var e=`// Problem: Custom setTimeout
// Recreate setTimeout / clearTimeout, plus clearAllTimeouts().
//
// Example:
//   const id = customSetTimeout(() => console.log('hi'), 50);
//   customClearTimeout(id);
//
// How it works:
// Wrap the native timer and remember its id in a Map.
// Clearing looks up the native id and cancels that timer.

const timers = new Map();
let nextId = 1;

/**
 * Schedules \`callback\` after \`delay\` ms and returns a custom timer id.
 */
function customSetTimeout(callback, delay) {
  const id = nextId++;
  const nativeId = setTimeout(() => {
    callback();
    timers.delete(id);
  }, delay);

  // Remember the native id so we can cancel this timer later.
  timers.set(id, nativeId);
  return id;
}

/**
 * Cancels one custom timer.
 */
function customClearTimeout(id) {
  const nativeId = timers.get(id);
  if (nativeId === undefined) return;
  clearTimeout(nativeId);
  timers.delete(id);
}

/**
 * Cancels every timer created by customSetTimeout.
 */
function clearAllTimeouts() {
  for (const nativeId of timers.values()) clearTimeout(nativeId);
  timers.clear();
}

const ran = [];
customSetTimeout(() => ran.push('kept'), 20);
const cancelled = customSetTimeout(() => ran.push('should not run'), 20);
customClearTimeout(cancelled);

await new Promise((resolve) => setTimeout(resolve, 40));
clearAllTimeouts();

console.log('Input');
console.log(['run kept after 20ms', 'cancel the second timer']);
console.log('Output');
console.log({ ran, pending: timers.size }); // { ran: ["kept"], pending: 0 }
`;export{e as default};
//# sourceMappingURL=Custom-SetTimeout-C7BcUHSS.js.map