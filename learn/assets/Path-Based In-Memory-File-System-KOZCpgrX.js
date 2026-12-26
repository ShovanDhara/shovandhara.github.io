var e=`// Implement a Hierarchical Key-Value Store (Path-Based In-Memory File System)

/**
 * Node represents one segment in the hierarchical tree.
 *
 * Example:
 * For path "a/b/c", we create three Node instances:
 * root -> a -> b -> c
 */
class Node {
  constructor() {
    // Stores immediate child nodes.
    // Map uses the path segment as the key and Node as the value.
    // Example: "a" => Node, "b" => Node.
    // Map provides convenient has(), get(), set() and delete() APIs.
    this.children = new Map();

    // Stores the actual value associated with this path.
    // Initially undefined because no value has been assigned.
    this.value = undefined;

    // Tracks whether a value was explicitly assigned.
    // Needed because undefined can also be a valid stored value.
    // A node can exist without having a value.
    this.hasValue = false;
  }
}

/**
 * FileSystem manages the complete hierarchical tree.
 * All public operations start from the root node.
 */
class FileSystem {
  constructor() {
    // Root is the starting point of our tree.
    // Every path is resolved relative to this node.
    this.root = new Node();
  }

  /**
   * Converts a path string into individual segments.
   * Example: "a/b/c" => ["a", "b", "c"]
   */
  parsePath(path) {
    // Validate that path is a non-empty string.
    if (typeof path !== 'string' || !path.trim()) {
      throw new Error('Invalid path');
    }

    // Split by "/" to get individual path segments.
    // filter(Boolean) removes empty segments caused by repeated
    // or leading/trailing slashes.
    const parts = path.split('/').filter(Boolean);

    // Prevent an empty path from accidentally resolving to root.
    if (parts.length === 0) {
      throw new Error('Root path is not allowed');
    }

    return parts;
  }

  /**
   * Finds an existing node without creating anything.
   * Returns the Node if found, otherwise null.
   */
  traverse(path) {
    // Convert path into individual segments.
    const parts = this.parsePath(path);

    // Always begin traversal from root.
    let current = this.root;

    // Visit each segment one by one.
    for (const part of parts) {
      // Check whether the current node has this child.
      // If missing, the complete path cannot exist.
      if (!current.children.has(part)) {
        return null;
      }

      // Move one level deeper into the tree.
      // get(part) returns the corresponding child Node.
      current = current.children.get(part);
    }

    // All segments were found, so return the final node.
    return current;
  }

  /**
   * Creates a path and all its missing parent nodes.
   * Existing nodes are reused rather than duplicated.
   */
  create(path) {
    // Convert path into individual segments.
    const parts = this.parsePath(path);

    // Start from root.
    let current = this.root;

    // Iterate through every path segment.
    for (const part of parts) {
      // Create a child only if it doesn't already exist.
      if (!current.children.has(part)) {
        // Store a new Node against the current path segment.
        current.children.set(part, new Node());
      }

      // Move to the child node before processing the next segment.
      current = current.children.get(part);
    }

    return true;
  }

  /**
   * Stores a value against a given path.
   * Automatically creates missing paths.
   */
  set(path, value) {
    // Ensure the complete path exists before assigning a value.
    this.create(path);

    // Retrieve the final node corresponding to this path.
    const node = this.traverse(path);

    // Store the actual value.
    node.value = value;

    // Mark that a value has explicitly been assigned.
    node.hasValue = true;

    return true;
  }

  /**
   * Retrieves the value associated with a path.
   */
  get(path) {
    // Find the node without creating missing paths.
    const node = this.traverse(path);

    // Return undefined if the path doesn't exist
    // or if the node has no explicitly assigned value.
    if (!node || !node.hasValue) {
      return undefined;
    }

    // Return the stored value.
    return node.value;
  }

  /**
   * Checks whether a path exists in the tree.
   */
  exists(path) {
    // traverse() returns a Node if the path exists,
    // otherwise null. We convert that into a boolean.
    return this.traverse(path) !== null;
  }

  /**
   * Deletes a node and its entire subtree.
   */
  delete(path) {
    // Convert path into individual segments.
    const parts = this.parsePath(path);

    // Start from root.
    let current = this.root;

    // Traverse until the parent of the target node.
    // We stop at length - 1 because deletion happens
    // through the parent's children Map.
    for (let i = 0; i < parts.length - 1; i++) {
      // Move to the next child.
      current = current.children.get(parts[i]);

      // If any parent is missing, deletion is impossible.
      if (!current) {
        return false;
      }
    }

    // Delete the target node from its parent's Map.
    // Removing this reference also makes the complete
    // descendant subtree inaccessible through this tree.
    return current.children.delete(parts[parts.length - 1]);
  }

  /**
   * Lists the immediate children of a given path.
   */
  list(path = '') {
    let node;

    // Empty path means the caller wants root-level children.
    if (path === '') {
      node = this.root;
    } else {
      // Otherwise, find the requested node.
      node = this.traverse(path);
    }

    // Return an empty array if the path doesn't exist.
    if (!node) {
      return [];
    }

    // Map.keys() returns an iterator of child names.
    // Spread syntax converts that iterator into an array.
    return [...node.children.keys()];
  }
}

// ==========================================
// TEST CASES
// ==========================================

const fs = new FileSystem();

// Create hierarchical paths.
fs.create('company/engineering/frontend');
fs.create('company/engineering/backend');

// Set values.
fs.set('company/engineering/frontend', 'React');
fs.set('company/engineering/backend', 'Node.js');

// Get values.
console.log(fs.get('company/engineering/frontend')); // React
console.log(fs.get('company/engineering/backend')); // Node.js

// Check whether paths exist.
console.log(fs.exists('company')); // true
console.log(fs.exists('company/hr')); // false

// List immediate children.
console.log(fs.list('company')); // ["engineering"]
console.log(fs.list('company/engineering'));
// ["frontend", "backend"]

// Delete a node and its subtree.
fs.delete('company/engineering/frontend');

console.log(fs.exists('company/engineering/frontend')); // false
console.log(fs.get('company/engineering/backend')); // Node.js
`;export{e as default};
//# sourceMappingURL=Path-Based%20In-Memory-File-System-KOZCpgrX.js.map