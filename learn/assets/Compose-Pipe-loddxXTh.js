var e=`// Problem: Compose and pipe
// Combine functions into one.
//
// compose(f, g)(x) = f(g(x))   right to left
// pipe(f, g)(x)    = g(f(x))   left to right
//
// How it works:
// Both helpers pass a value through a list of functions.
// compose starts from the last function. pipe starts from the first.

/**
 * Runs functions from right to left.
 * compose(addOne, double)(3) → addOne(double(3))
 */
function compose(...fns) {
  return (value) => fns.reduceRight((acc, fn) => fn(acc), value);
}

/**
 * Runs functions from left to right.
 * pipe(double, addOne)(3) → addOne(double(3))
 */
function pipe(...fns) {
  return (value) => fns.reduce((acc, fn) => fn(acc), value);
}

const double = (n) => n * 2;
const addOne = (n) => n + 1;
const input = 3;

console.log('Input');
console.log({ value: input, compose: 'addOne(double(x))', pipe: 'double then addOne' });
console.log('Output');
console.log({
  compose: compose(addOne, double)(input),
  pipe: pipe(double, addOne)(input),
}); // { compose: 7, pipe: 7 }
`;export{e as default};
//# sourceMappingURL=Compose-Pipe-loddxXTh.js.map