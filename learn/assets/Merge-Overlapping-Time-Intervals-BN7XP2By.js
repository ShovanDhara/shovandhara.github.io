var e=`// Problem: Merge overlapping intervals
// Combine intervals that overlap.
//
// Example:
//   [[1, 3], [2, 6], [8, 10]] → [[1, 6], [8, 10]]
//
// How it works:
// Sort by start time. Then walk left to right and extend the last merged
// interval whenever the next one starts before it ends.

/**
 * Merges overlapping [start, end] intervals.
 */
function mergeIntervals(intervals) {
  // Sorting makes overlapping intervals sit next to each other.
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [sorted[0]];

  for (const [start, end] of sorted.slice(1)) {
    const last = merged[merged.length - 1];

    if (start <= last[1]) {
      // Overlap: stretch the current interval to cover the new end.
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

const input = [
  [1, 3],
  [2, 6],
  [8, 10],
];

console.log('Input');
console.log(input);
console.log('Output');
console.log(mergeIntervals(input)); // [[1, 6], [8, 10]]
`;export{e as default};
//# sourceMappingURL=Merge-Overlapping-Time-Intervals-BN7XP2By.js.map