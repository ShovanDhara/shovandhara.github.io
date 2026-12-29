var e=`// Problem: Undo / redo
// Save history so the user can undo and redo changes.
//
// Example:
//   history.push('a'); history.push('b');
//   undo → 'a'
//   redo → 'b'
//
// How it works:
// \`past\` is a stack of previous values. \`future\` stores values that were undone.
// A new push clears \`future\`, because redo is no longer valid.

/**
 * Keeps undo and redo stacks around the current value.
 */
class History {
  constructor(start) {
    this.past = [];
    this.present = start;
    this.future = [];
  }

  /**
   * Records a new current value.
   */
  push(value) {
    this.past.push(this.present);
    this.present = value;

    // A fresh edit invalidates the redo stack.
    this.future = [];
  }

  /**
   * Moves one step backward, if there is history.
   */
  undo() {
    if (this.past.length === 0) return this.present;
    this.future.push(this.present);
    this.present = this.past.pop();
    return this.present;
  }

  /**
   * Moves one step forward after an undo.
   */
  redo() {
    if (this.future.length === 0) return this.present;
    this.past.push(this.present);
    this.present = this.future.pop();
    return this.present;
  }
}

const history = new History('empty');
history.push('hello');
history.push('hello world');

console.log('Input');
console.log(['push hello', 'push hello world', 'undo', 'redo']);
console.log('Output');
console.log({ undo: history.undo(), redo: history.redo() }); // { undo: "hello", redo: "hello world" }
`;export{e as default};
//# sourceMappingURL=Undo-Redo-History-Manager-Qj7PtM29.js.map