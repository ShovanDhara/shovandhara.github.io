var e=`// Problem: File explorer
// Show a nested folder tree. Click a folder to expand or collapse it.

import { useState } from 'react';

const TREE = {
  name: 'src',
  children: [
    { name: 'App.tsx' },
    {
      name: 'components',
      children: [{ name: 'Button.tsx' }, { name: 'Tabs.tsx' }],
    },
  ],
};

function Node({ node }) {
  const [open, setOpen] = useState(true);
  const isFolder = Boolean(node.children);

  return (
    <div style={{ marginLeft: 12 }}>
      <button type="button" onClick={() => isFolder && setOpen((value) => !value)}>
        {isFolder ? (open ? '📂' : '📁') : '📄'} {node.name}
      </button>
      {isFolder && open
        ? node.children.map((child) => <Node key={child.name} node={child} />)
        : null}
    </div>
  );
}

export function FileExplorer() {
  return <Node node={TREE} />;
}
`;export{e as default};
//# sourceMappingURL=React-File-Explorer-Tree-Eil0p-q8.js.map