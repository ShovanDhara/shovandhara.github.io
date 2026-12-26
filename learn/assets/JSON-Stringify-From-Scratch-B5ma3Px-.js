var e=`// Problem: JSON.stringify
// Convert a value to a JSON string without using JSON.stringify.
//
// Example:
//   stringify({ a: 1, b: [true, null] }) → '{"a":1,"b":[true,null]}'

function stringify(value) {
  if (value === null) return 'null';
  if (typeof value === 'string') return \`"\${value}"\`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return \`[\${value.map(stringify).join(',')}]\`;

  const entries = Object.entries(value).map(([key, nested]) => \`"\${key}":\${stringify(nested)}\`);
  return \`{\${entries.join(',')}}\`;
}

const input = { a: 1, b: [true, null, 'hi'] };

console.log('Input');
console.log(input);
console.log('Output');
console.log(stringify(input));
`;export{e as default};
//# sourceMappingURL=JSON-Stringify-From-Scratch-B5ma3Px-.js.map