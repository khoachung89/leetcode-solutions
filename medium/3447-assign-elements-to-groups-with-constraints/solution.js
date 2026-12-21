/**
 * @param {number[]} groups
 * @param {number[]} elements
 * @return {number[]}
 */
var assignElements = function (groups, elements) {
  let mx = 0;
  for (const g of groups) mx = Math.max(mx, g);
  const owner = new Int32Array(mx + 1).fill(-1); // owner[v] = smallest index of an element dividing v
  const seen = new Set();
  elements.forEach((e, j) => {
    if (e > mx || seen.has(e)) return;
    seen.add(e);
    for (let m = e; m <= mx; m += e) if (owner[m] === -1) owner[m] = j;
  });
  return groups.map((g) => owner[g]);
};

module.exports = { assignElements };
