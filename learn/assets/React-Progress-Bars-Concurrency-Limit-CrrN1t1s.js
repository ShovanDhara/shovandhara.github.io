var e=`// Problem: Progress bars with a limit
// Click to add a bar. Only 2 bars can run at once. Extra bars wait in a queue.
//
// How it works:
// One interval updates every bar. On each tick, only the first two unfinished
// bars advance. Later bars stay at 0 until a running bar finishes.

import { useEffect, useState } from 'react';

const LIMIT = 2;

/**
 * Shows progress bars that run with a concurrency limit.
 */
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
          // Finished bars stay at 100 and do not use a slot.
          if (bar.progress >= 100) return bar;

          // Extra unfinished bars wait until a running bar completes.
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
//# sourceMappingURL=React-Progress-Bars-Concurrency-Limit-CrrN1t1s.js.map