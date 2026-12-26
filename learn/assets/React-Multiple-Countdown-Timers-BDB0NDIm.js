var e=`// Problem: Multiple timers
// Add countdown timers. One shared interval updates all of them.
//
// How it works:
// Each timer stores seconds left. One interval ticks every second and
// decreases every timer together, instead of creating a timer per countdown.

import { useEffect, useState } from 'react';

/**
 * Lets the user add 5-second countdowns driven by one interval.
 */
export function Timers() {
  const [timers, setTimers] = useState([]);

  function addTimer() {
    setTimers((current) => [...current, { id: Date.now(), left: 5 }]);
  }

  useEffect(() => {
    const id = setInterval(() => {
      setTimers((current) =>
        current.map((timer) => ({ ...timer, left: Math.max(0, timer.left - 1) })),
      );
    }, 1000);

    // Clear the shared interval when the component unmounts.
    return () => clearInterval(id);
  }, []);

  return (
    <section>
      <button type="button" onClick={addTimer}>
        Add 5s timer
      </button>
      <ul>
        {timers.map((timer) => (
          <li key={timer.id}>{timer.left}s</li>
        ))}
      </ul>
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Multiple-Countdown-Timers-BDB0NDIm.js.map