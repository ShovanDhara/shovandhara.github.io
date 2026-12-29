var e=`// Problem: Recursive object filter
// Keep only values that pass a predicate. Walk nested objects.
//
// Example:
//   keep numbers greater than 1
//   { a: 1, b: { c: 2 } } → { b: { c: 2 } }
//
// How it works:
// Recurse into arrays and objects. Drop values that fail \`keep\`.
// If a nested object becomes empty, drop that object too.

/**
 * Filters nested data. \`keep\` decides whether a leaf value stays.
 */
function filterObject(value, keep) {
  if (Array.isArray(value)) {
    return value.map((item) => filterObject(item, keep)).filter((item) => item !== undefined);
  }

  if (value && typeof value === 'object') {
    const result = {};
    for (const [key, nested] of Object.entries(value)) {
      const filtered = filterObject(nested, keep);
      // undefined means this key should disappear.
      if (filtered !== undefined) result[key] = filtered;
    }

    // An empty object after filtering is treated as removed.
    return Object.keys(result).length ? result : undefined;
  }

  // Leaf value: keep it only when the predicate passes.
  return keep(value) ? value : undefined;
}

const input = { a: 1, b: { c: 2, d: 0 } };

console.log('Input');
console.log(input);
console.log('Output');
console.log(filterObject(input, (value) => value > 1)); // { b: { c: 2 } }
`;export{e as default};
//# sourceMappingURL=Recursive-Object-Filter-DlKYWCe2.js.map