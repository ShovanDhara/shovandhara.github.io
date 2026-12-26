var e=`// Problem: Recursive object filter
// Keep only values that pass a predicate. Walk nested objects.
//
// Example:
//   keep numbers greater than 1
//   { a: 1, b: { c: 2 } } → { b: { c: 2 } }

function filterObject(value, keep) {
  if (Array.isArray(value)) {
    return value.map((item) => filterObject(item, keep)).filter((item) => item !== undefined);
  }

  if (value && typeof value === 'object') {
    const result = {};
    for (const [key, nested] of Object.entries(value)) {
      const filtered = filterObject(nested, keep);
      if (filtered !== undefined) result[key] = filtered;
    }
    return Object.keys(result).length ? result : undefined;
  }

  return keep(value) ? value : undefined;
}

const input = { a: 1, b: { c: 2, d: 0 } };

console.log('Input');
console.log(input);
console.log('Output');
console.log(filterObject(input, (value) => value > 1));
`;export{e as default};
//# sourceMappingURL=Recursive-Object-Filter-CoID_JEd.js.map