var e=`// Problem: Nested checkboxes
// Checking a parent checks all children.
// If only some children are checked, the parent is indeterminate.

import { useState } from 'react';

const TREE = {
  id: 'all',
  label: 'All',
  children: [
    { id: 'docs', label: 'Docs' },
    { id: 'photos', label: 'Photos' },
  ],
};

export function NestedCheckboxes() {
  const [checked, setChecked] = useState({ docs: false, photos: false });
  const values = Object.values(checked);
  const allOn = values.every(Boolean);
  const someOn = values.some(Boolean);

  return (
    <section>
      <label>
        <input
          type="checkbox"
          checked={allOn}
          ref={(el) => {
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
//# sourceMappingURL=React-Nested-Indeterminate-Checkboxes-B2a3r1RU.js.map