var e=`// Problem: Observable store
// Store values by key and notify listeners when a key changes.
//
// Example:
//   store.subscribe('name', (value) => console.log(value));
//   store.set('name', 'Ada');
//
// How it works:
// \`data\` holds the current values. \`listeners\` holds callbacks per key.
// set() updates the value, then calls every listener for that key.

/**
 * Tiny key-value store with per-key subscriptions.
 */
class Store {
  constructor() {
    this.data = new Map();
    this.listeners = new Map();
  }

  /**
   * Saves a value and notifies anyone watching this key.
   */
  set(key, value) {
    this.data.set(key, value);
    for (const listener of this.listeners.get(key) ?? []) listener(value);
  }

  get(key) {
    return this.data.get(key);
  }

  /**
   * Registers a callback that runs whenever this key is set.
   */
  subscribe(key, listener) {
    const list = this.listeners.get(key) ?? [];
    list.push(listener);
    this.listeners.set(key, list);
  }
}

const updates = [];
const store = new Store();
store.subscribe('name', (value) => updates.push(value));
store.set('name', 'Ada');
store.set('name', 'Lin');

console.log('Input');
console.log(['Ada', 'Lin']);
console.log('Output');
console.log(updates); // ["Ada", "Lin"]
`;export{e as default};
//# sourceMappingURL=Reactive-StoreData-Observable-BNQsS6l-.js.map