var e=`// Problem: Compose and pipe
// combine functions into one.
//
// compose(f, g)(x) = f(g(x))   right to left
// pipe(f, g)(x)    = g(f(x))   left to right

function compose(...fns) {
  return (value) => fns.reduceRight((acc, fn) => fn(acc), value);
}

function pipe(...fns) {
  return (value) => fns.reduce((acc, fn) => fn(acc), value);
}

const double = (n) => n * 2;
const addOne = (n) => n + 1;
const input = 3;

console.log('Input');
console.log({ value: input, compose: 'addOne(double(x))', pipe: 'addOne(double(x))' });
console.log('Output');
console.log({
  compose: compose(addOne, double)(input),
  pipe: pipe(double, addOne)(input),
});
`;export{e as default};
//# sourceMappingURL=Compose-Pipe-DQZA9SYG.js.map