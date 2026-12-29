var e=`// Problem: DOM traverse
// Walk every element under a root node.
// DFS = go deep first. BFS = go level by level.
//
// How it works:
// DFS recurses into a child before visiting that child's siblings.
// BFS uses a queue so parents are visited before their children.

/**
 * Depth-first walk. Visits a node, then each child subtree.
 */
function dfs(root, visit) {
  visit(root);
  for (const child of root.children) dfs(child, visit);
}

/**
 * Breadth-first walk. Visits nodes level by level.
 */
function bfs(root, visit) {
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    visit(node);

    // Children wait in the queue until the current level is done.
    queue.push(...node.children);
  }
}

const html = '<section><p>a</p><p>b</p></section><span>c</span>';
const root = document.createElement('div');
root.innerHTML = html;

const dfsTags = [];
const bfsTags = [];
dfs(root, (el) => dfsTags.push(el.tagName));
bfs(root, (el) => bfsTags.push(el.tagName));

console.log('Input');
console.log(html);
console.log('Output');
console.log({ dfs: dfsTags, bfs: bfsTags }); // { dfs: ["DIV", "SECTION", "P", "P", "SPAN"], bfs: ["DIV", "SECTION", "SPAN", "P", "P"] }
`;export{e as default};
//# sourceMappingURL=DOM-Traverse-CQAn7Iha.js.map