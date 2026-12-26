var e=`// Problem: getElementsByClassName
// Find every element under root that has the given class.
//
// Example:
//   getByClassName(root, 'item')

function getByClassName(root, className) {
  const found = [];

  function walk(node) {
    if (node.classList.contains(className)) found.push(node);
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
console.log(getByClassName(root, 'item').map((el) => el.textContent));
`;export{e as default};
//# sourceMappingURL=Get-Elements-By-Class-Name-C9hP3XA1.js.map