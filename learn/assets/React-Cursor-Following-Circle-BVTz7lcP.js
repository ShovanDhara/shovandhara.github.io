var e=`// Problem: Cursor follower
// A circle follows the mouse.

import { useEffect, useState } from 'react';

export function CursorCircle() {
  const [pos, setPos] = useState({ x: 40, y: 40 });

  useEffect(() => {
    function onMove(event) {
      setPos({ x: event.clientX, y: event.clientY });
    }
    window.addEventListener('mousemove', onMove);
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
//# sourceMappingURL=React-Cursor-Following-Circle-BVTz7lcP.js.map