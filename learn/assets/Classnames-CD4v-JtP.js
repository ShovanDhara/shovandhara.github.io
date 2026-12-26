var e=`// Problem: Classnames
// Join class names from strings, arrays, and objects.
// Skip falsy values. Object keys are included when the value is true.
//
// Example:
//   classnames('btn', { active: true, hidden: false })
//   → "btn active"

function classnames(...args) {
  const names = [];

  for (const arg of args) {
    if (!arg) continue;

    if (typeof arg === 'string') {
      names.push(arg);
    } else if (Array.isArray(arg)) {
      names.push(classnames(...arg));
    } else if (typeof arg === 'object') {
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
console.log(examples.map((args) => classnames(...args)));
`;export{e as default};
//# sourceMappingURL=Classnames-CD4v-JtP.js.map