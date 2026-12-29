var e=`// Problem: getElementsByStyle
// Find elements whose computed style matches the given properties.
//
// Example:
//   getByStyle(root, { color: 'rgb(255, 0, 0)' })
//
// How it works:
// Walk the tree and read getComputedStyle for each element.
// Keep the element only when every requested property matches.

/**
 * Returns descendants of \`root\` whose computed styles match \`styles\`.
 */
function getByStyle(root, styles) {
  const found = [];

  function walk(node) {
    const computed = getComputedStyle(node);

    // every() requires all requested style properties to match.
    const matches = Object.entries(styles).every(([prop, value]) => computed[prop] === value);
    if (matches) found.push(node);
    for (const child of node.children) walk(child);
  }

  walk(root);
  return found;
}

const html = '<p style="color: rgb(255, 0, 0)">red</p><p>plain</p>';
const root = document.createElement('div');
root.innerHTML = html;

// getComputedStyle needs the node to be in the document.
document.body.appendChild(root);

console.log('Input');
console.log({ html, style: { color: 'rgb(255, 0, 0)' } });
console.log('Output');
console.log(getByStyle(root, { color: 'rgb(255, 0, 0)' }).map((el) => el.textContent)); // ["red"]
root.remove();
`;export{e as default};
//# sourceMappingURL=Get-Elements-By-Style-DItNF0T2.js.map