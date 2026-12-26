var e=`// Problem: Merge overlapping intervals
// Combine intervals that overlap.
//
// Example:
//   [[1, 3], [2, 6], [8, 10]] → [[1, 6], [8, 10]]

function mergeIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [sorted[0]];

  for (const [start, end] of sorted.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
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
console.log(mergeIntervals(input));
`;export{e as default};
//# sourceMappingURL=Merge-Overlapping-Time-Intervals-TLMOnYl6.js.map