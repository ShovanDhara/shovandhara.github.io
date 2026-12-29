var e=`// Problem: Transactional key-value store
// Support get/set, plus begin / commit / rollback.
// Changes inside a transaction stay hidden until commit.
//
// Example:
//   store.set('a', 1);
//   store.begin();
//   store.set('a', 2);
//   store.rollback();
//   store.get('a') → 1
//
// How it works:
// begin() snapshots the current Map. commit() throws the snapshot away.
// rollback() restores the snapshot.

/**
 * In-memory key-value store with nested transactions.
 */
class KVStore {
  constructor() {
    this.data = new Map();

    // Each begin() pushes a copy of the data at that moment.
    this.stack = [];
  }

  get(key) {
    return this.data.get(key);
  }

  set(key, value) {
    this.data.set(key, value);
  }

  /**
   * Starts a transaction by saving the current data.
   */
  begin() {
    this.stack.push(new Map(this.data));
  }

  /**
   * Keeps the current data and drops the snapshot.
   */
  commit() {
    this.stack.pop();
  }

  /**
   * Restores the snapshot taken by the matching begin().
   */
  rollback() {
    this.data = this.stack.pop();
  }
}

const store = new KVStore();
store.set('a', 1);
store.begin();
store.set('a', 2);

// Inside the transaction the new value is visible.
const during = store.get('a');
store.rollback();

console.log('Input');
console.log(['set a=1', 'begin', 'set a=2', 'get a', 'rollback', 'get a']);
console.log('Output');
console.log({ during, afterRollback: store.get('a') }); // { during: 2, afterRollback: 1 }
`;export{e as default};
//# sourceMappingURL=Transactional-KV-Store-BpT515eJ.js.map