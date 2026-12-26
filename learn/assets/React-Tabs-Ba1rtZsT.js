var e=`// Problem: Tabs
// Click a tab to show its panel.
//
// Example:
//   Overview | Features
//   [overview content]

import { useState } from 'react';

const TABS = [
  { id: 'overview', label: 'Overview', body: 'This is the overview.' },
  { id: 'features', label: 'Features', body: 'This is the features panel.' },
  { id: 'settings', label: 'Settings', body: 'This is settings.' },
];

export function Tabs() {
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
//# sourceMappingURL=React-Tabs-Ba1rtZsT.js.map