var e=`// Problem: Once
// Wrap a function so it runs only the first time.
// Later calls return the first result.
//
// Example:
//   const init = once(() => console.log('setup'));
//   init();
//   init();
//   // setup prints once

function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const setup = once((name) => \`ready:\${name}\`);

console.log('Input');
console.log(['app', 'app']);
console.log('Output');
console.log([setup('app'), setup('app')]);
`;export{e as default};
//# sourceMappingURL=Once-Cek6JtLL.js.map