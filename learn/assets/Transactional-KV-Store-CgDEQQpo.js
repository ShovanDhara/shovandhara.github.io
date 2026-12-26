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

class KVStore {
  constructor() {
    this.data = new Map();
    this.stack = [];
  }

  get(key) {
    return this.data.get(key);
  }

  set(key, value) {
    this.data.set(key, value);
  }

  begin() {
    this.stack.push(new Map(this.data));
  }

  commit() {
    this.stack.pop();
  }

  rollback() {
    this.data = this.stack.pop();
  }
}

const store = new KVStore();
store.set('a', 1);
store.begin();
store.set('a', 2);
const during = store.get('a');
store.rollback();

console.log('Input');
console.log(['set a=1', 'begin', 'set a=2', 'get a', 'rollback', 'get a']);
console.log('Output');
console.log({ during, afterRollback: store.get('a') });
`;export{e as default};
//# sourceMappingURL=Transactional-KV-Store-CgDEQQpo.js.map