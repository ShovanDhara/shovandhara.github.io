var e=`// Problem: Find identical node
// Two trees have the same shape. Given a node in tree A, find the same node in tree B.
//
// Example:
//   findIdenticalNode(rootA, rootB, nodeInA)
//
// How it works:
// Record the child index at each step from the node up to the root.
// Replay those indexes from rootB downward.

/**
 * Finds the node in tree B that sits at the same path as \`nodeA\` in tree A.
 */
function findIdenticalNode(rootA, rootB, nodeA) {
  const path = [];
  let current = nodeA;

  // Walk upward and remember which child index we came from.
  while (current && current !== rootA) {
    const parent = current.parentElement;
    path.push([...parent.children].indexOf(current));
    current = parent;
  }

  // Replay the path from the root of tree B. The path was stored bottom-up.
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
console.log(nodeB.textContent); // "b"
`;export{e as default};
//# sourceMappingURL=Find-Identical-Node-DkMH9rrt.js.map