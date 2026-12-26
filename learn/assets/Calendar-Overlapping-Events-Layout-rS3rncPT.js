var e=`// Problem: Calendar layout
// Overlapping events share the day column side by side.
// Return each event's column index and how many columns that group needs.
//
// Example:
//   9-10 and 9:30-10:30 overlap → two columns

function layoutEvents(events) {
  const sorted = [...events].sort((a, b) => a.start - b.start);
  const placed = [];

  for (const event of sorted) {
    const overlapping = placed.filter(
      (other) => event.start < other.end && event.end > other.start,
    );
    const used = new Set(overlapping.map((other) => other.column));
    let column = 0;
    while (used.has(column)) column++;

    placed.push({ ...event, column, columns: 1 });
  }

  for (const event of placed) {
    const group = placed.filter((other) => event.start < other.end && event.end > other.start);
    event.columns = Math.max(...group.map((other) => other.column)) + 1;
  }

  return placed;
}

const input = [
  { id: 'A', start: 9, end: 10 },
  { id: 'B', start: 9.5, end: 10.5 },
  { id: 'C', start: 11, end: 12 },
];

console.log('Input');
console.log(input);
console.log('Output');
console.log(layoutEvents(input));
`;export{e as default};
//# sourceMappingURL=Calendar-Overlapping-Events-Layout-rS3rncPT.js.map