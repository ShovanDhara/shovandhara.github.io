var e=`// Problem: Modal
// Open a modal. Close it with the button, Escape, or the backdrop.

import { useEffect, useState } from 'react';

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setOpen(true)}>
        Open modal
      </button>
      {open ? (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.4)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{ background: '#fff', padding: 16 }}
          >
            <p>Hello from the modal.</p>
            <button type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Priority-Modal-Manager-DmMwvBTU.js.map