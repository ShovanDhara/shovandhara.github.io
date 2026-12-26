var e=`// Problem: Cursor follower
// A circle follows the mouse.
//
// How it works:
// Listen for mousemove on window and store the pointer position.
// The circle is fixed to the viewport and centered on that point.

import { useEffect, useState } from 'react';

/**
 * Draws a circle that tracks the mouse.
 */
export function CursorCircle() {
  const [pos, setPos] = useState({ x: 40, y: 40 });

  useEffect(() => {
    function onMove(event) {
      setPos({ x: event.clientX, y: event.clientY });
    }
    window.addEventListener('mousemove', onMove);

    // Remove the listener when the component unmounts.
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: 24,
        height: 24,
        borderRadius: '50%',
        background: '#2563eb',
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
}
`;export{e as default};
//# sourceMappingURL=React-Cursor-Following-Circle-BxwJXVi8.js.map