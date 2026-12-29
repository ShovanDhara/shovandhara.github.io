var e=`// Problem: Calendar layout
// Overlapping events share the day column side by side.
// Return each event's column index and how many columns that group needs.
//
// Example:
//   9-10 and 9:30-10:30 overlap → two columns
//
// How it works:
// Sort by start time. Place each event in the first free column among
// events that overlap it. Then set \`columns\` to the width of that overlap group.

/**
 * Assigns a column and column count to each calendar event.
 */
function layoutEvents(events) {
  const sorted = [...events].sort((a, b) => a.start - b.start);
  const placed = [];

  for (const event of sorted) {
    // Events already placed that overlap this one.
    const overlapping = placed.filter(
      (other) => event.start < other.end && event.end > other.start,
    );

    // Columns already taken by those overlapping events.
    const used = new Set(overlapping.map((other) => other.column));
    let column = 0;
    while (used.has(column)) column++;

    placed.push({ ...event, column, columns: 1 });
  }

  // After placement, each overlap group needs enough columns for its widest point.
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
console.log(layoutEvents(input)); // [{ id: "A", start: 9, end: 10, column: 0, columns: 2 }, { id: "B", start: 9.5, end: 10.5, column: 1, columns: 2 }, { id: "C", start: 11, end: 12, column: 0, columns: 1 }]
`;export{e as default};
//# sourceMappingURL=Calendar-Overlapping-Events-Layout-p52ffHGX.js.map