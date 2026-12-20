/**
 * @param {string[][]} favoriteCompanies
 * @return {number[]}
 */
var peopleIndexes = function (favoriteCompanies) {
  const sets = favoriteCompanies.map((lst) => new Set(lst));
  const n = sets.length;
  const isSubset = (a, b) => {
    for (const x of a) if (!b.has(x)) return false;
    return true;
  };
  const result = [];
  for (let i = 0; i < n; i++) {
    let covered = false;
    for (let j = 0; j < n && !covered; j++) {
      // A bigger list is the only kind that can contain list i (lists hold distinct names).
      if (j !== i && sets[j].size > sets[i].size && isSubset(sets[i], sets[j])) covered = true;
    }
    if (!covered) result.push(i);
  }
  return result;
};

module.exports = { peopleIndexes };
