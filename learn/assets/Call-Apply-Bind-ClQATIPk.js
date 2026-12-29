var e=`// Problem: call, apply, bind
// Recreate Function.prototype.call / apply / bind.
//
// call  → pass arguments one by one
// apply → pass arguments as an array
// bind  → return a new function with \`this\` fixed
//
// How it works:
// Temporarily attach the function as a method on the target object.
// Calling it as a method makes \`this\` equal that object.

/**
 * Calls \`fn\` with \`this\` set to \`thisArg\` and the given arguments.
 */
function myCall(fn, thisArg, ...args) {
  // A unique key avoids clashing with real properties on thisArg.
  const key = Symbol('fn');
  thisArg[key] = fn;

  // Method call: thisArg[key](...) sets \`this\` to thisArg.
  const result = thisArg[key](...args);
  delete thisArg[key];
  return result;
}

/**
 * Same as myCall, but arguments arrive as an array.
 */
function myApply(fn, thisArg, args = []) {
  return myCall(fn, thisArg, ...args);
}

/**
 * Returns a new function whose \`this\` is locked to \`thisArg\`.
 * Extra arguments can still be passed when the bound function is called.
 */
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
}); // { call: "Hi, Ada", apply: "Hello, Ada", bind: "Hey, Ada" }
`;export{e as default};
//# sourceMappingURL=Call-Apply-Bind-ClQATIPk.js.map