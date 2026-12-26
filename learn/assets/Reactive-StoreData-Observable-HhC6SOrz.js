var e=`// Problem: Observable store
// Store values by key and notify listeners when a key changes.
//
// Example:
//   store.subscribe('name', (value) => console.log(value));
//   store.set('name', 'Ada');

class Store {
  constructor() {
    this.data = new Map();
    this.listeners = new Map();
  }

  set(key, value) {
    this.data.set(key, value);
    for (const listener of this.listeners.get(key) ?? []) listener(value);
  }

  get(key) {
    return this.data.get(key);
  }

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
console.log(updates);
`;export{e as default};
//# sourceMappingURL=Reactive-StoreData-Observable-HhC6SOrz.js.map