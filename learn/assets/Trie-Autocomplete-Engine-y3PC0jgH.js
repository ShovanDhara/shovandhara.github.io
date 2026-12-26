var e=`// Problem: Autocomplete
// Store words in a trie and return words that start with a prefix.
//
// Example:
//   insert "cat", "car", "dog"
//   search "ca" → ["cat", "car"]

class Trie {
  constructor() {
    this.root = {};
  }

  insert(word) {
    let node = this.root;
    for (const char of word) {
      node[char] ??= {};
      node = node[char];
    }
    node.word = word;
  }

  search(prefix) {
    let node = this.root;
    for (const char of prefix) {
      if (!node[char]) return [];
      node = node[char];
    }
    return this.collect(node);
  }

  collect(node, found = []) {
    if (node.word) found.push(node.word);
    for (const child of Object.values(node)) {
      if (typeof child === 'object') this.collect(child, found);
    }
    return found;
  }
}

const trie = new Trie();
const words = ['cat', 'car', 'dog'];
const prefix = 'ca';

for (const word of words) trie.insert(word);

console.log('Input');
console.log({ words, prefix });
console.log('Output');
console.log(trie.search(prefix));
`;export{e as default};
//# sourceMappingURL=Trie-Autocomplete-Engine-y3PC0jgH.js.map