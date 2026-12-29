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
//
// How it works:
// A Map keeps insertion order. The first key is the oldest.
// Using a key moves it to the end, so eviction always removes the oldest key.

/**
 * Least Recently Used cache.
 * Map insertion order is used as the recency list.
 */
class LRUCache {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.map = new Map();
  }

  /**
   * Returns a value and marks that key as recently used.
   */
  get(key) {
    if (!this.map.has(key)) return undefined;

    const value = this.map.get(key);

    // Delete and re-insert so this key becomes the newest entry.
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  /**
   * Stores a value. If the key already exists, refresh its recency first.
   */
  set(key, value) {
    // Remove the old entry so the new write lands at the end of the Map.
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);

    // The first Map key is the least recently used item.
    if (this.map.size > this.maxSize) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}

const cache = new LRUCache(2);
cache.set('a', 1);
cache.set('b', 2);

// Reading 'a' makes 'b' the oldest item.
const first = cache.get('a');

// Cache is full, so inserting 'c' evicts 'b'.
cache.set('c', 3);

console.log('Input');
console.log(['set a=1', 'set b=2', 'get a', 'set c=3', 'get b', 'get c']);
console.log('Output');
console.log({
  'get a': first,
  'get b': cache.get('b'),
  'get c': cache.get('c'),
}); // { "get a": 1, "get b": undefined, "get c": 3 }
`;export{e as default};
//# sourceMappingURL=LRU-Cache-r9KNecee.js.map