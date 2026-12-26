var e=`import { useState } from 'react';

export function Counter() {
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
//# sourceMappingURL=Counter-d6V7cpxs.js.map