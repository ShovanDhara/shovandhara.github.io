var e=`import { useEffect, useState } from 'react';

// Problem: Uber interactive grid
// Activate all 3 x 3 grid cells. They deactivate one by one in reverse order.
//
// How it works:
// activeCells stores the current state and activationOrder stores the click order.
// When all cells are active, timers remove the last clicked cell first.

const GRID_SIZE = 3;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
const DEACTIVATION_DELAY = 500;

export default function UberInteractiveGrid() {
  // Tracks currently activated cells.
  const [activeCells, setActiveCells] = useState<number[]>([]);

  // Stores cells in the order they were activated.
  const [activationOrder, setActivationOrder] = useState<number[]>([]);

  // Indicates whether reverse deactivation has started.
  const [isDeactivating, setIsDeactivating] = useState(false);

  // Handle cell click.
  const handleCellClick = (index: number) => {
    // Ignore clicks during deactivation.
    if (isDeactivating) return;

    // Prevent activating the same cell twice.
    if (activeCells.includes(index)) return;

    // Add the clicked cell to active state.
    const updatedCells = [...activeCells, index];

    // Maintain activation order.
    setActiveCells(updatedCells);
    setActivationOrder(updatedCells);

    // Start deactivation when all cells are activated.
    if (updatedCells.length === TOTAL_CELLS) {
      setIsDeactivating(true);
    }
  };

  // Reverse deactivation effect.
  useEffect(() => {
    // Nothing to do if deactivation hasn't started.
    if (!isDeactivating || activationOrder.length === 0) return;

    // Take the last activated cell.
    const lastCell = activationOrder[activationOrder.length - 1];

    // Wait before deactivating the cell.
    const timer = setTimeout(() => {
      // Remove the last activated cell.
      setActiveCells((prev) => prev.filter((cell) => cell !== lastCell));

      // Remove it from activation history.
      setActivationOrder((prev) => prev.slice(0, -1));

      if (activationOrder.length === 1) {
        setIsDeactivating(false);
      }
    }, DEACTIVATION_DELAY);

    // Cleanup prevents stale timers when the effect reruns
    // or the component unmounts.
    return () => clearTimeout(timer);
  }, [isDeactivating, activationOrder]);

  return (
    <div className="grid-container" style={{ display: 'grid', gap: 16 }}>
      <section className="io-block">
        <h2>Input</h2>
        <pre>
          {JSON.stringify(
            {
              gridSize: GRID_SIZE,
              totalCells: TOTAL_CELLS,
              deactivationDelayMs: DEACTIVATION_DELAY,
              deactivationMode: 'reverse activation order',
            },
            null,
            2,
          )}
        </pre>
      </section>

      <section className="io-block">
        <h2>Grid</h2>
        <div
          className="grid"
          style={{
            display: 'grid',
            gridTemplateColumns: \`repeat(\${GRID_SIZE}, 48px)\`,
            gap: 8,
          }}
        >
          {Array.from({ length: TOTAL_CELLS }, (_, index) => (
            <button
              key={index}
              type="button"
              className={activeCells.includes(index) ? 'cell active' : 'cell'}
              disabled={isDeactivating}
              onClick={() => handleCellClick(index)}
              style={{
                height: 48,
                border: '1px solid #a1a1aa',
                background: activeCells.includes(index) ? '#22c55e' : '#e5e7eb',
              }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveCells([]);
            setActivationOrder([]);
            setIsDeactivating(false);
          }}
        >
          Reset
        </button>
      </section>

      <section className="io-block">
        <h2>Output</h2>
        <pre>
          {JSON.stringify(
            {
              activeCells,
              activationOrder,
              status: isDeactivating
                ? 'Deactivating in reverse order'
                : activeCells.length === TOTAL_CELLS
                  ? 'Grid complete'
                  : 'Waiting for activation',
            },
            null,
            2,
          )}
        </pre>
      </section>
    </div>
  );
}
`;export{e as default};
//# sourceMappingURL=Uber-Interactive-Grid-B4YR3WlF.js.map