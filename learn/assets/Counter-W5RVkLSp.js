var e=`// Problem: Counter
// Show a number and increase it when the button is clicked.
//
// How it works:
// useState stores the current count. Clicking Increment schedules an update.
// The updater form \`current => current + 1\` uses the latest value.

import { useState } from 'react';

/**
 * A tiny React counter used to practice state and breakpoints.
 */
export function Counter() {
  // count is the value shown on the page. setCount asks React to re-render.
  const [count, setCount] = useState(0);

  function increment() {
    // Set a breakpoint here, then click Increment in the browser.
    setCount((current) => current + 1);
  }

  return (
    <section>
      <p>Count: {count}</p>
      <button type="button" onClick={increment}>
        Increment
      </button>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=Counter-W5RVkLSp.js.map