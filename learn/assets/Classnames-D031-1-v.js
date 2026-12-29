var e=`// Problem: Classnames
// Join class names from strings, arrays, and objects.
// Skip falsy values. Object keys are included when the value is true.
//
// Example:
//   classnames('btn', { active: true, hidden: false })
//   → "btn active"
//
// How it works:
// Walk every argument. Strings are kept, arrays are flattened,
// and object keys are kept only when their value is truthy.

/**
 * Builds a className string from mixed inputs.
 */
function classnames(...args) {
  const names = [];

  for (const arg of args) {
    // Skip null, undefined, false, 0, and ''.
    if (!arg) continue;

    if (typeof arg === 'string') {
      names.push(arg);
    } else if (Array.isArray(arg)) {
      // Recurse so nested arrays are flattened into one list.
      names.push(classnames(...arg));
    } else if (typeof arg === 'object') {
      // Include the key only when the condition is true.
      for (const [key, value] of Object.entries(arg)) {
        if (value) names.push(key);
      }
    }
  }

  return names.filter(Boolean).join(' ');
}

const examples = [
  ['btn', 'primary'],
  ['btn', { active: true, hidden: false }],
  [['btn', ['lg']], null, 'wide'],
];

console.log('Input');
console.log(examples);
console.log('Output');
console.log(examples.map((args) => classnames(...args))); // ["btn primary", "btn active", "btn lg wide"]
`;export{e as default};
//# sourceMappingURL=Classnames-D031-1-v.js.map