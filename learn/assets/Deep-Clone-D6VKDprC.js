var e=`// Problem: Deep clone
// Copy an object so nested objects are not shared.
//
// Example:
//   const copy = deepClone({ user: { name: 'Ada' } });
//   copy.user.name = 'Lin';
//   original stays 'Ada'

function deepClone(value) {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(deepClone);

  const copy = {};
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key]);
  }
  return copy;
}

const input = { user: { name: 'Ada' }, tags: ['js'] };
const copy = deepClone(input);
copy.user.name = 'Lin';
copy.tags.push('ts');

console.log('Input');
console.log(input);
console.log('Output');
console.log(copy);
`;export{e as default};
//# sourceMappingURL=Deep-Clone-D6VKDprC.js.map