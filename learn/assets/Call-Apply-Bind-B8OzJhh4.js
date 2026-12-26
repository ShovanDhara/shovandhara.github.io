var e=`// Problem: call, apply, bind
// Recreate Function.prototype.call / apply / bind.
//
// call  → pass arguments one by one
// apply → pass arguments as an array
// bind  → return a new function with \`this\` fixed

function myCall(fn, thisArg, ...args) {
  const key = Symbol('fn');
  thisArg[key] = fn;
  const result = thisArg[key](...args);
  delete thisArg[key];
  return result;
}

function myApply(fn, thisArg, args = []) {
  return myCall(fn, thisArg, ...args);
}

function myBind(fn, thisArg, ...boundArgs) {
  return function (...callArgs) {
    return myCall(fn, thisArg, ...boundArgs, ...callArgs);
  };
}

const user = { name: 'Ada' };

function greet(greeting) {
  return \`\${greeting}, \${this.name}\`;
}

console.log('Input');
console.log({ user, calls: ['Hi', 'Hello', 'Hey'] });
console.log('Output');
console.log({
  call: myCall(greet, user, 'Hi'),
  apply: myApply(greet, user, ['Hello']),
  bind: myBind(greet, user, 'Hey')(),
});
`;export{e as default};
//# sourceMappingURL=Call-Apply-Bind-B8OzJhh4.js.map