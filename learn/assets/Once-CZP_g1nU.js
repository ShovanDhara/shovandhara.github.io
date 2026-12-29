var e=`// Problem: Once
// Wrap a function so it runs only the first time.
// Later calls return the first result.
//
// Example:
//   const init = once(() => console.log('setup'));
//   init();
//   init();
//   // setup prints once
//
// How it works:
// A flag remembers whether \`fn\` already ran. The first result is stored and reused.

/**
 * Returns a function that calls \`fn\` only once.
 */
function once(fn) {
  // False until the wrapped function has been invoked.
  let called = false;

  // Holds the value from the first successful call.
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      // apply keeps the original \`this\` and arguments from the first call.
      result = fn.apply(this, args);
    }

    // Later calls skip \`fn\` and return the saved result.
    return result;
  };
}

const setup = once((name) => \`ready:\${name}\`);

console.log('Input');
console.log(['app', 'app']);
console.log('Output');
console.log([setup('app'), setup('app')]); // ["ready:app", "ready:app"]
`;export{e as default};
//# sourceMappingURL=Once-CZP_g1nU.js.map