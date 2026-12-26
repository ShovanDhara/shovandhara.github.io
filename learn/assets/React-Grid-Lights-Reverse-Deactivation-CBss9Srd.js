var e=`// Problem: Grid lights
// Click cells to turn them on. When every cell is on, turn them off in reverse click order.

import { useState } from 'react';

const SIZE = 4;

export function GridLights() {
  const [on, setOn] = useState([]);
  const [busy, setBusy] = useState(false);

  function clickCell(index) {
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
//# sourceMappingURL=React-Grid-Lights-Reverse-Deactivation-CBss9Srd.js.map