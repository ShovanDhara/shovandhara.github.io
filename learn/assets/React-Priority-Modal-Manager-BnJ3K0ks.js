var e=`// Problem: Modal
// Open a modal. Close it with the button, Escape, or the backdrop.
//
// How it works:
// \`open\` decides whether the overlay is rendered.
// Escape is handled with a window listener. Backdrop clicks close the modal.
// Clicks inside the dialog call stopPropagation so they do not close it.

import { useEffect, useState } from 'react';

/**
 * A simple modal with button, Escape, and backdrop close actions.
 */
export function ModalDemo() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);

    // Clean up the listener when the component unmounts.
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
//# sourceMappingURL=React-Priority-Modal-Manager-BnJ3K0ks.js.map