var e=`// Problem: Sort users
// Sort by id, but put missing names at the end.
//
// Example:
//   [{ id: 2, name: null }, { id: 1, name: 'Ada' }]
//   → [{ id: 1, name: 'Ada' }, { id: 2, name: null }]
//
// How it works:
// Named users come first. Inside each group, sort by id.

/**
 * Returns a new array sorted by name presence, then by id.
 */
function sortUsers(users) {
  const validUsers = [];
  const invalidUsers = [];

  for (const user of users) {
    if (user.name == null) {
      invalidUsers.push(user);
    } else {
      validUsers.push(user);
    }
  }

  validUsers.sort((a, b) => Number(a.id) - Number(b.id));

  const sortedUsers = [...validUsers, ...invalidUsers];

  return sortedUsers;
}

const input = [
  { id: 3, name: 'Lin' },
  { id: 1, name: null },
  { id: 2, name: 'Ada' },
];

console.log('Input');
console.log(input);
console.log('Output');
console.log(sortUsers(input)); // [{ id: 2, name: "Ada" }, { id: 3, name: "Lin" }, { id: 1, name: null }]
`;export{e as default};
//# sourceMappingURL=Sort-Users-By-Id-Null-Names-Last-DIS9eVYj.js.map