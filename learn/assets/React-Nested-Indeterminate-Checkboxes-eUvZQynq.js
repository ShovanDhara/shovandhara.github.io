var e=`// Problem: Nested checkboxes
// Checking a parent checks all children.
// If only some children are checked, the parent is indeterminate.
//
// How it works:
// Child checked state lives in an object. The parent is checked when every
// child is checked, and indeterminate when some but not all are checked.

import { useState } from 'react';

const TREE = {
  id: 'all',
  label: 'All',
  children: [
    { id: 'docs', label: 'Docs' },
    { id: 'photos', label: 'Photos' },
  ],
};

/**
 * A parent checkbox that controls two child checkboxes.
 */
export function NestedCheckboxes() {
  const [checked, setChecked] = useState({ docs: false, photos: false });
  const values = Object.values(checked);

  // Parent is fully on only when every child is on.
  const allOn = values.every(Boolean);

  // Parent is mixed when at least one child is on, but not all.
  const someOn = values.some(Boolean);

  return (
    <section>
      <label>
        <input
          type="checkbox"
          checked={allOn}
          ref={(el) => {
            // indeterminate is a DOM property, not a React attribute.
            if (el) el.indeterminate = someOn && !allOn;
          }}
          onChange={(event) =>
            setChecked({ docs: event.target.checked, photos: event.target.checked })
          }
        />
        {TREE.label}
      </label>
      <div style={{ marginLeft: 16 }}>
        {TREE.children.map((child) => (
          <label key={child.id} style={{ display: 'block' }}>
            <input
              type="checkbox"
              checked={checked[child.id]}
              onChange={(event) =>
                setChecked((current) => ({ ...current, [child.id]: event.target.checked }))
              }
            />
            {child.label}
          </label>
        ))}
      </div>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Nested-Indeterminate-Checkboxes-eUvZQynq.js.map