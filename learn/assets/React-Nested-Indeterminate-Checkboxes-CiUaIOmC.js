var e=`import { useState } from 'react';

// Each node can have children, which are also TreeNodes.
type TreeNode = {
  id: string;
  label: string;
  children?: TreeNode[];
};

// Our nested checkbox data.
const TREE: TreeNode = {
  id: 'all',
  label: 'All',
  children: [
    {
      id: 'docs',
      label: 'Docs',
      children: [
        { id: 'work', label: 'Work' },
        { id: 'personal', label: 'Personal' },
      ],
    },
    {
      id: 'photos',
      label: 'Photos',
      children: [
        { id: 'travel', label: 'Travel' },
        { id: 'family', label: 'Family' },
      ],
    },
  ],
};

export default function NestedCheckboxes() {
  // Store selected checkbox IDs.
  const [checked, setChecked] = useState<Set<string>>(new Set());

  // Collect the current node ID and all descendant IDs.
  const getIds = (node: TreeNode): string[] => {
    return [node.id, ...(node.children ?? []).flatMap((child) => getIds(child))];
  };

  // Check or uncheck a node and all its descendants.
  const toggle = (node: TreeNode): void => {
    const ids = getIds(node);

    setChecked((prev) => {
      // Create a copy to avoid mutating React state.
      const next = new Set(prev);

      // If everything is already checked, uncheck it.
      // Otherwise, check everything.
      const shouldCheck = !ids.every((id) => prev.has(id));

      ids.forEach((id) => {
        if (shouldCheck) {
          next.add(id);
        } else {
          next.delete(id);
        }
      });

      return next;
    });
  };

  // Recursively render each checkbox.
  const render = (node: TreeNode): React.ReactNode => {
    // Get current node + descendant IDs.
    const ids = getIds(node);

    // Count how many of those IDs are selected.
    const count = ids.filter((id) => checked.has(id)).length;

    // Checked when every ID is selected.
    const isChecked = count === ids.length;

    // Indeterminate when some, but not all, IDs are selected.
    const isIndeterminate = count > 0 && !isChecked;

    return (
      <div style={{ marginLeft: 16 }}>
        <label>
          <input
            type="checkbox"

            // React controls the checked state.
            checked={isChecked}

            // Indeterminate is a DOM property, not a React attribute.
            ref={(el) => {
              if (el) {
                el.indeterminate = isIndeterminate;
              }
            }}

            // Toggle current node and its descendants.
            onChange={() => toggle(node)}
          />

          {node.label}
        </label>

        {/* Render children recursively. */}
        {node.children?.map((child) => {
          return <div key={child.id}>{render(child)}</div>;
        })}
      </div>
    );
  };

  // Start rendering from the root node.
  return <>{render(TREE)}</>;
}
`;export{e as default};
//# sourceMappingURL=React-Nested-Indeterminate-Checkboxes-CiUaIOmC.js.map