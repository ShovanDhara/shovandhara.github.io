var e=`// Problem: getElementsByClassName
// Find every element under root that has the given class.
//
// Example:
//   getByClassName(root, 'item')
//
// How it works:
// Walk the DOM tree. If a node has the class, keep it, then visit its children.

/**
 * Returns every descendant of \`root\` that includes \`className\`.
 * The root itself is checked too.
 */
function getByClassName(root, className) {
  const found = [];

  function walk(node) {
    if (node.classList.contains(className)) found.push(node);

    // children is the element-only child list, so text nodes are skipped.
    for (const child of node.children) walk(child);
  }

  walk(root);
  return found;
}

const html = '<p class="item">one</p><div><p class="item">two</p><p>skip</p></div>';
const root = document.createElement('div');
root.innerHTML = html;

console.log('Input');
console.log({ html, className: 'item' });
console.log('Output');
console.log(getByClassName(root, 'item').map((el) => el.textContent)); // ["one", "two"]
`;export{e as default};
//# sourceMappingURL=Get-Elements-By-Class-Name-C1njhyvu.js.map