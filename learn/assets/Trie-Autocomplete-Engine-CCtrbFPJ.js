var e=`// Problem: Autocomplete
// Store words in a trie and return words that start with a prefix.
//
// Example:
//   insert "cat", "car", "dog"
//   search "ca" → ["cat", "car"]
//
// How it works:
// Each node is a plain object of child letters. A completed word is stored
// on the last letter. Search walks the prefix, then collects every word below it.

/**
 * Prefix tree used for autocomplete.
 */
class Trie {
  constructor() {
    // Root has no letter of its own. Children hang off character keys.
    this.root = {};
  }

  /**
   * Adds a word one character at a time.
   */
  insert(word) {
    let node = this.root;
    for (const char of word) {
      // Create the child node if this letter has not been seen yet.
      node[char] ??= {};
      node = node[char];
    }

    // Mark the end of the word so collect() can find it later.
    node.word = word;
  }

  /**
   * Returns every stored word that starts with \`prefix\`.
   */
  search(prefix) {
    let node = this.root;
    for (const char of prefix) {
      // Missing letter means no word has this prefix.
      if (!node[char]) return [];
      node = node[char];
    }
    return this.collect(node);
  }

  /**
   * Walks every descendant and gathers completed words.
   */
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
console.log(trie.search(prefix)); // ["cat", "car"]
`;export{e as default};
//# sourceMappingURL=Trie-Autocomplete-Engine-CCtrbFPJ.js.map