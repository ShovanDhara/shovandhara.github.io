var e=`// Problem: Tabs
// Click a tab to show its panel.
//
// Example:
//   Overview | Features
//   [overview content]
//
// How it works:
// \`active\` stores the selected tab id. Clicking a button updates that id.
// The panel text comes from the matching tab object.

import { useState } from 'react';

const TABS = [
  { id: 'overview', label: 'Overview', body: 'This is the overview.' },
  { id: 'features', label: 'Features', body: 'This is the features panel.' },
  { id: 'settings', label: 'Settings', body: 'This is settings.' },
];

/**
 * Renders tab buttons and the panel for the active tab.
 */
export function Tabs() {
  // Start on the first tab.
  const [active, setActive] = useState('overview');
  const current = TABS.find((tab) => tab.id === active);

  return (
    <section>
      <div>
        {TABS.map((tab) => (
          <button key={tab.id} type="button" onClick={() => setActive(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <p>{current?.body}</p>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Tabs-wlAGK5jn.js.map