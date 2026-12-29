var e=`// Problem: Curry
// Turn f(a, b, c) into f(a)(b)(c).
//
// Example:
//   const add = curry((a, b) => a + b);
//   add(1)(2) → 3
//
// How it works:
// Keep collecting arguments. When enough have arrived, call the original function.
// \`fn.length\` is the number of parameters the original function expects.

/**
 * Returns a curried version of \`fn\`.
 * Arguments can be passed one at a time or in groups.
 */
function curry(fn) {
  return function curried(...args) {
    // Enough arguments have been collected, so run the original function.
    if (args.length >= fn.length) return fn(...args);

    // Otherwise return another function that appends more arguments.
    return (...more) => curried(...args, ...more);
  };
}

const add = curry((a, b, c) => a + b + c);

console.log('Input');
console.log(['add(1)(2)(3)', 'add(1, 2)(3)']);
console.log('Output');
console.log([add(1)(2)(3), add(1, 2)(3)]); // [6, 6]
`;export{e as default};
//# sourceMappingURL=Curry-aeHOgTk7.js.map