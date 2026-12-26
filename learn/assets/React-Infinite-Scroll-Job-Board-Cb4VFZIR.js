var e=`// Problem: Infinite scroll
// Show a list. When the user clicks Load more, append the next page.
//
// How it works:
// \`count\` is how many jobs are visible. Load more increases that count
// by one page until every job is shown.

import { useState } from 'react';

const ALL_JOBS = Array.from({ length: 12 }, (_, i) => \`Job \${i + 1}\`);
const PAGE = 4;

/**
 * Shows jobs a page at a time.
 */
export function JobBoard() {
  const [count, setCount] = useState(PAGE);
  const jobs = ALL_JOBS.slice(0, count);

  return (
    <section>
      <ul>
        {jobs.map((job) => (
          <li key={job}>{job}</li>
        ))}
      </ul>
      {count < ALL_JOBS.length ? (
        <button type="button" onClick={() => setCount((n) => n + PAGE)}>
          Load more
        </button>
      ) : (
        <p>No more jobs.</p>
      )}
    </section>
  );
}
`;export{e as default};
//# sourceMappingURL=React-Infinite-Scroll-Job-Board-Cb4VFZIR.js.map