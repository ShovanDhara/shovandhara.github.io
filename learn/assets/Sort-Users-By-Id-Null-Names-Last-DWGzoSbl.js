var e=`// Problem: Sort users
// Sort by id, but put missing names at the end.
//
// Example:
//   [{ id: 2, name: null }, { id: 1, name: 'Ada' }]
//   → [{ id: 1, name: 'Ada' }, { id: 2, name: null }]

function sortUsers(users) {
  return [...users].sort((a, b) => {
    const aMissing = !a.name;
    const bMissing = !b.name;
    if (aMissing !== bMissing) return aMissing ? 1 : -1;
    return a.id - b.id;
  });
}

const input = [
  { id: 3, name: 'Lin' },
  { id: 1, name: null },
  { id: 2, name: 'Ada' },
];

console.log('Input');
console.log(input);
console.log('Output');
console.log(sortUsers(input));
`;export{e as default};
//# sourceMappingURL=Sort-Users-By-Id-Null-Names-Last-DWGzoSbl.js.map