var e=`// Problem: Custom setTimeout
// Recreate setTimeout / clearTimeout, plus clearAllTimeouts().
//
// Example:
//   const id = customSetTimeout(() => console.log('hi'), 50);
//   customClearTimeout(id);

const timers = new Map();
let nextId = 1;

function customSetTimeout(callback, delay) {
  const id = nextId++;
  const nativeId = setTimeout(() => {
    callback();
    timers.delete(id);
  }, delay);
  timers.set(id, nativeId);
  return id;
}

function customClearTimeout(id) {
  const nativeId = timers.get(id);
  if (nativeId === undefined) return;
  clearTimeout(nativeId);
  timers.delete(id);
}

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
console.log({ ran, pending: timers.size });
`;export{e as default};
//# sourceMappingURL=Custom-SetTimeout-6J9JljUd.js.map