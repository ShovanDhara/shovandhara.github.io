var e=`// Problem: Multiple timers
// Add countdown timers. One shared interval updates all of them.

import { useEffect, useState } from 'react';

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
//# sourceMappingURL=React-Multiple-Countdown-Timers-B-w4EGda.js.map