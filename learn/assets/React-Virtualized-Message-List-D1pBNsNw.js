var e=`// Problem: Virtual list
// Render only the messages that fit on screen, not the whole list.
//
// How it works:
// A tall inner spacer keeps the scrollbar honest.
// scrollTop tells us which rows are visible, and only those rows are rendered.

import { useState } from 'react';

const MESSAGES = Array.from({ length: 200 }, (_, i) => \`Message \${i + 1}\`);
const ROW = 28;
const HEIGHT = 200;

/**
 * Shows a long message list by rendering only the visible window.
 */
export function MessageList() {
  const [scrollTop, setScrollTop] = useState(0);

  // First visible row, plus a small buffer so scrolling does not flash empty space.
  const start = Math.floor(scrollTop / ROW);
  const visible = Math.ceil(HEIGHT / ROW) + 1;
  const slice = MESSAGES.slice(start, start + visible);

  return (
    <div
      style={{ height: HEIGHT, overflow: 'auto', border: '1px solid #ddd' }}
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      {/* Full height spacer so the scrollbar matches all 200 messages. */}
      <div style={{ height: MESSAGES.length * ROW, position: 'relative' }}>
        {slice.map((message, i) => (
          <div key={message} style={{ position: 'absolute', top: (start + i) * ROW, height: ROW }}>
            {message}
          </div>
        ))}
      </div>
    </div>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Virtualized-Message-List-D1pBNsNw.js.map