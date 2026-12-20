/**
 * @param {string[]} equations
 * @return {boolean}
 */
var equationsPossible = function (equations) {
  const parent = Array.from({ length: 26 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const id = (ch) => ch.charCodeAt(0) - 97;
  // Pass 1: every "==" merges the two letters' groups.
  for (const eq of equations) {
    if (eq[1] === "=") parent[find(id(eq[0]))] = find(id(eq[3]));
  }
  // Pass 2: a "!=" between letters of the same group is a contradiction.
  for (const eq of equations) {
    if (eq[1] === "!" && find(id(eq[0])) === find(id(eq[3]))) return false;
  }
  return true;
};

module.exports = { equationsPossible };
