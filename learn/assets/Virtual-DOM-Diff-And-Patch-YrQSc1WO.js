var e=`// Problem: Tiny virtual DOM
// Describe UI with objects, turn them into real DOM, then update the page
// when the description changes.
//
// Example:
//   h('p', {}, ['hello']) → <p>hello</p>

function h(type, props, children) {
  return { type, props, children };
}

function render(vnode) {
  if (typeof vnode === 'string') return document.createTextNode(vnode);

  const el = document.createElement(vnode.type);
  for (const [key, value] of Object.entries(vnode.props)) {
    el.setAttribute(key, value);
  }
  for (const child of vnode.children) el.appendChild(render(child));
  return el;
}

function update(parent, oldNode, newNode) {
  parent.replaceChild(render(newNode), parent.childNodes[0] ?? render(oldNode));
}

const host = document.createElement('div');
const first = h('p', { id: 'msg' }, ['hello']);
host.appendChild(render(first));
const before = host.innerHTML;

const second = h('p', { id: 'msg' }, ['hello world']);
update(host, first, second);

console.log('Input');
console.log({ first, second });
console.log('Output');
console.log({ before, after: host.innerHTML });
`;export{e as default};
//# sourceMappingURL=Virtual-DOM-Diff-And-Patch-YrQSc1WO.js.map