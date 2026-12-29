var e=`// Problem: Flip phone keypad
// Old phones cycle letters on the same key: 2 → a, 22 → b, 222 → c.
// A pause starts the next letter.
//
// Example:
//   taps: 2, 2, pause, 2 → "ba"
//
// How it works:
// Repeated taps on the same key replace the last letter.
// A pause or a different key commits the current letter and starts a new one.

const KEYS = {
  2: 'abc',
  3: 'def',
  4: 'ghi',
  5: 'jkl',
  6: 'mno',
  7: 'pqrs',
  8: 'tuv',
  9: 'wxyz',
};

/**
 * Converts a list of keypad taps into text.
 */
function typeMessage(taps) {
  let text = '';
  let lastKey = null;
  let count = 0;

  for (const tap of taps) {
    if (tap === 'pause') {
      // Pause ends the current letter so the next tap starts a new one.
      lastKey = null;
      count = 0;
      continue;
    }

    if (tap === lastKey) {
      // Same key again: cycle to the next letter on that key.
      count++;
      text = text.slice(0, -1);
    } else {
      lastKey = tap;
      count = 0;
    }

    const letters = KEYS[tap];
    text += letters[count % letters.length];
  }

  return text;
}

const first = ['2', '2', 'pause', '2'];
const second = ['4', '4', '4'];

console.log('Input');
console.log({ first, second });
console.log('Output');
console.log({
  first: typeMessage(first),
  second: typeMessage(second),
}); // { first: "ba", second: "i" }
`;export{e as default};
//# sourceMappingURL=Flip-Phone-Multi-Tap-Keypad-CDm9notU.js.map