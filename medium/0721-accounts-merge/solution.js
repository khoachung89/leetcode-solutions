/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
var accountsMerge = function (accounts) {
  const parent = new Map(); // email -> parent email (union-find)
  const owner = new Map(); // email -> name
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  for (const account of accounts) {
    const name = account[0];
    const first = account[1];
    for (let i = 1; i < account.length; i++) {
      const email = account[i];
      if (!parent.has(email)) {
        parent.set(email, email);
        owner.set(email, name);
      }
      const ra = find(first);
      const rb = find(email);
      if (ra !== rb) parent.set(rb, ra);
    }
  }
  const groups = new Map();
  for (const email of parent.keys()) {
    const root = find(email);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(email);
  }
  const result = [];
  for (const [root, emails] of groups) {
    emails.sort(); // default sort compares UTF-16 code units, like an ordinal sort
    result.push([owner.get(root), ...emails]);
  }
  return result;
};

module.exports = { accountsMerge };
