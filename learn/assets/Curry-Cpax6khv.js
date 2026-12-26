var e=`// Problem: Curry
// Turn f(a, b, c) into f(a)(b)(c).
//
// Example:
//   const add = curry((a, b) => a + b);
//   add(1)(2) → 3

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}

const add = curry((a, b, c) => a + b + c);

console.log('Input');
console.log(['add(1)(2)(3)', 'add(1, 2)(3)']);
console.log('Output');
console.log([add(1)(2)(3), add(1, 2)(3)]);
`;export{e as default};
//# sourceMappingURL=Curry-Cpax6khv.js.map