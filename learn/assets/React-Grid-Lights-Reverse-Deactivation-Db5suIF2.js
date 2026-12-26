var e=`// Problem: Grid lights
// Click cells to turn them on. When every cell is on, turn them off in reverse click order.
//
// How it works:
// \`on\` stores the click order. When the grid is full, reverse that list
// and turn cells off one by one with timeouts.

import { useState } from 'react';

const SIZE = 4;

/**
 * A 2x2 grid that lights up on click and turns off in reverse order.
 */
export function GridLights() {
  // Indexes of cells that are currently on, in click order.
  const [on, setOn] = useState([]);

  // True while the reverse turn-off animation is running.
  const [busy, setBusy] = useState(false);

  function clickCell(index) {
    // Ignore clicks during the animation, or on a cell that is already on.
    if (busy || on.includes(index)) return;
    const next = [...on, index];
    setOn(next);

    if (next.length === SIZE) {
      setBusy(true);
      next
        .slice()
        .reverse()
        .forEach((cell, step) => {
          setTimeout(
            () => {
              setOn((current) => current.filter((id) => id !== cell));
              if (step === next.length - 1) setBusy(false);
            },
            (step + 1) * 300,
          );
        });
    }
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 48px)', gap: 8 }}>
      {Array.from({ length: SIZE }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => clickCell(index)}
          style={{
            height: 48,
            background: on.includes(index) ? '#22c55e' : '#e5e7eb',
          }}
        />
      ))}
    </div>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Grid-Lights-Reverse-Deactivation-Db5suIF2.js.map