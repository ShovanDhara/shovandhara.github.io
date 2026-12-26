var e=`// Problem: DOM traverse
// Walk every element under a root node.
// DFS = go deep first. BFS = go level by level.

function dfs(root, visit) {
  visit(root);
  for (const child of root.children) dfs(child, visit);
}

function bfs(root, visit) {
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    visit(node);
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
console.log({ dfs: dfsTags, bfs: bfsTags });
`;export{e as default};
//# sourceMappingURL=DOM-Traverse-CwgYXdQj.js.map