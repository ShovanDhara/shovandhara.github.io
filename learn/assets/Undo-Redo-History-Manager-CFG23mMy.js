var e=`// Problem: Undo / redo
// Save history so the user can undo and redo changes.
//
// Example:
//   history.push('a'); history.push('b');
//   undo → 'a'
//   redo → 'b'

class History {
  constructor(start) {
    this.past = [];
    this.present = start;
    this.future = [];
  }

  push(value) {
    this.past.push(this.present);
    this.present = value;
    this.future = [];
  }

  undo() {
    if (this.past.length === 0) return this.present;
    this.future.push(this.present);
    this.present = this.past.pop();
    return this.present;
  }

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
console.log({ undo: history.undo(), redo: history.redo() });
`;export{e as default};
//# sourceMappingURL=Undo-Redo-History-Manager-CFG23mMy.js.map