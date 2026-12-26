var e=`// Problem: Virtual list
// Render only the messages that fit on screen, not the whole list.

import { useState } from 'react';

const MESSAGES = Array.from({ length: 200 }, (_, i) => \`Message \${i + 1}\`);
const ROW = 28;
const HEIGHT = 200;

export function MessageList() {
  const [scrollTop, setScrollTop] = useState(0);
  const start = Math.floor(scrollTop / ROW);
  const visible = Math.ceil(HEIGHT / ROW) + 1;
  const slice = MESSAGES.slice(start, start + visible);

  return (
    <div
      style={{ height: HEIGHT, overflow: 'auto', border: '1px solid #ddd' }}
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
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
//# sourceMappingURL=React-Virtualized-Message-List-BjIne_Ux.js.map