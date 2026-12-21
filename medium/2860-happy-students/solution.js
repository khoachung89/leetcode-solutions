/**
 * @param {number[]} nums
 * @return {number}
 */
var countWays = function (nums) {
  const a = [...nums].sort((p, q) => p - q);
  const n = a.length;
  let ways = 0;
  // Pick k students: they must be the k smallest values (a[0..k-1]).
  for (let k = 0; k <= n; k++) {
    const chosenOk = k === 0 || a[k - 1] < k; // every chosen student needs k > nums
    const restOk = k === n || a[k] > k; // every other student needs k < nums
    if (chosenOk && restOk) ways++;
  }
  return ways;
};

module.exports = { countWays };
