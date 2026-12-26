var e=`// Problem: Find identical node
// Two trees have the same shape. Given a node in tree A, find the same node in tree B.
//
// Example:
//   findIdenticalNode(rootA, rootB, nodeInA)

function findIdenticalNode(rootA, rootB, nodeA) {
  const path = [];
  let current = nodeA;

  while (current && current !== rootA) {
    const parent = current.parentElement;
    path.push([...parent.children].indexOf(current));
    current = parent;
  }

  let nodeB = rootB;
  for (let i = path.length - 1; i >= 0; i--) {
    nodeB = nodeB.children[path[i]];
  }
  return nodeB;
}

const html = '<ul><li>a</li><li>b</li></ul>';
const rootA = document.createElement('div');
const rootB = document.createElement('div');
rootA.innerHTML = html;
rootB.innerHTML = html;

const nodeA = rootA.querySelectorAll('li')[1];
const nodeB = findIdenticalNode(rootA, rootB, nodeA);

console.log('Input');
console.log({ html, nodeInA: nodeA.textContent });
console.log('Output');
console.log(nodeB.textContent);
`;export{e as default};
//# sourceMappingURL=Find-Identical-Node-Bc5SpZor.js.map