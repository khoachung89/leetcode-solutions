/**
 * @param {number[]} candiesCount
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canEat = function (candiesCount, queries) {
  // pre[t] = number of candies of all types before type t (at most 1e10, exact in a double)
  const pre = [0];
  for (const c of candiesCount) pre.push(pre[pre.length - 1] + c);
  return queries.map(([t, day, cap]) =>
    // eaten by the end of `day`: between day + 1 and (day + 1) * cap candies
    day + 1 <= pre[t + 1] && (day + 1) * cap > pre[t]
  );
};

module.exports = { canEat };
