var e=`// Problem: LRU Cache
// Keep at most \`maxSize\` items. When full, drop the least recently used item.
// get() and set() both mark an item as recently used.
//
// Example:
//   const cache = new LRUCache(2);
//   cache.set('a', 1);
//   cache.set('b', 2);
//   cache.get('a');
//   cache.set('c', 3); // drops 'b'

class LRUCache {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.maxSize) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}

const cache = new LRUCache(2);
cache.set('a', 1);
cache.set('b', 2);
const first = cache.get('a');
cache.set('c', 3);

console.log('Input');
console.log(['set a=1', 'set b=2', 'get a', 'set c=3', 'get b', 'get c']);
console.log('Output');
console.log({
  'get a': first,
  'get b': cache.get('b'),
  'get c': cache.get('c'),
});
`;export{e as default};
//# sourceMappingURL=LRU-Cache-B2BGN-sv.js.map