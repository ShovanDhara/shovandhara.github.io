var e=`// Problem: Minimum meeting rooms
// Merge overlapping intervals and calculate how many rooms are needed.
//
// Example:
//   [{ start: 1, end: 3 }, { start: 3, end: 6 },
//    { start: 8, end: 10 }, { start: 9, end: 12 }]
//   → Merged: [{ start: 1, end: 6 }, { start: 8, end: 12 }]
//   → Minimum rooms: 2
//
// How it works:
// Sort meetings by start time for merging. For the room count, sort start
// and end times separately, and reuse a room whenever an end <= next start.

export interface Interval {
  start: number;
  end: number;
}

export function mergeIntervals(intervals: Interval[]): Interval[] {
  if (intervals.length === 0) return [];

  intervals.sort((a, b) => a.start - b.start); // Sorting intervals

  const merged: Interval[] = [];
  merged.push(intervals[0]); // Add first interval

  // Iterate through intervals
  for (let i = 1; i < intervals.length; i++) {
    // Loop through each interval
    const last = merged[merged.length - 1]; // Last merged interval
    const current = intervals[i]; // Current interval

    if (current.start <= last.end) {
      // Merge if intervals overlap or touch
      last.end = Math.max(last.end, current.end); // Merge intervals
    } else {
      merged.push(current); // Otherwise, add as a new interval
    }
  }

  return merged;
}

export function minimumMeetingRooms(intervals: Interval[]): number {
  if (intervals.length === 0) return 0;

  const startTimes = intervals.map((interval) => interval.start).sort((a, b) => a - b);
  const endTimes = intervals.map((interval) => interval.end).sort((a, b) => a - b);

  let startIndex = 0;
  let endIndex = 0;
  let activeRooms = 0;
  let requiredRooms = 0;

  while (startIndex < intervals.length) {
    if (startTimes[startIndex] < endTimes[endIndex]) {
      activeRooms += 1;
      requiredRooms = Math.max(requiredRooms, activeRooms);
      startIndex += 1;
    } else {
      activeRooms -= 1;
      endIndex += 1;
    }
  }

  return requiredRooms;
}

const intervals: Interval[] = [
  { start: 1, end: 3 },
  { start: 1.5, end: 6 },
  { start: 7, end: 10 },
];

console.log('Input');
console.log(intervals);
console.log('Merged Intervals');
console.log(mergeIntervals(intervals)); // [{ start: 1, end: 6 }, { start: 7, end: 10 }]
console.log('Minimum Rooms');
console.log(minimumMeetingRooms(intervals)); // 2
`;export{e as default};
//# sourceMappingURL=Meeting-Rooms-Minimum-k-GWHytp.js.map