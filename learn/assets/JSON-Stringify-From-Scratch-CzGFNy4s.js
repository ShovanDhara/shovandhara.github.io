var e=`// Problem: JSON.stringify
// Convert a value to a JSON string without using JSON.stringify.
//
// Example:
//   stringify({ a: 1, b: [true, null] }) → '{"a":1,"b":[true,null]}'
//
// How it works:
// Handle each JSON type separately. Arrays and objects stringify their children
// and wrap the result in [] or {}.

/**
 * Serializes a JSON-safe value to a string.
 */
function stringify(value) {
  if (value === null) return 'null';
  if (typeof value === 'string') return \`"\${value}"\`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);

  if (Array.isArray(value)) {
    // Stringify each item, then join with commas inside brackets.
    return \`[\${value.map(stringify).join(',')}]\`;
  }

  // Objects become "key":value pairs inside braces.
  const entries = Object.entries(value).map(([key, nested]) => \`"\${key}":\${stringify(nested)}\`);
  return \`{\${entries.join(',')}}\`;
}

const input = { a: 1, b: [true, null, 'hi'] };

console.log('Input');
console.log(input);
console.log('Output');
console.log(stringify(input)); // '{"a":1,"b":[true,null,"hi"]}'
`;export{e as default};
//# sourceMappingURL=JSON-Stringify-From-Scratch-CzGFNy4s.js.map