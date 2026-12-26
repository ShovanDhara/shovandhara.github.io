var e=`// Problem: Progress bars with a limit
// Click to add a bar. Only 2 bars can run at once. Extra bars wait in a queue.

import { useEffect, useState } from 'react';

const LIMIT = 2;

export function ProgressBars() {
  const [bars, setBars] = useState([]);

  function addBar() {
    setBars((current) => [...current, { id: Date.now(), progress: 0 }]);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setBars((current) => {
        let running = 0;
        return current.map((bar) => {
          if (bar.progress >= 100) return bar;
          if (running >= LIMIT) return bar;
          running++;
          return { ...bar, progress: Math.min(100, bar.progress + 10) };
        });
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  return (
    <section>
      <button type="button" onClick={addBar}>
        Add bar
      </button>
      {bars.map((bar) => (
        <div key={bar.id}>
          <progress value={bar.progress} max="100" /> {bar.progress}%
        </div>
      ))}
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Progress-Bars-Concurrency-Limit-Cf5hY3SH.js.map