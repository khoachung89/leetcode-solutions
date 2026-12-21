/**
 * @param {number} hp
 * @param {number[]} damage
 * @param {number[]} requirement
 * @return {number}
 */
var totalScore = function (hp, damage, requirement) {
  const n = damage.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + damage[i];
  let total = 0;
  for (let j = 0; j < n; j++) {
    // start i scores at room j when hp - (pre[j+1] - pre[i]) >= requirement[j]
    const need = pre[j + 1] + requirement[j] - hp;
    let lo = 0;
    let hi = j + 1; // first index in pre[0..j] with pre[i] >= need
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pre[mid] >= need) hi = mid;
      else lo = mid + 1;
    }
    total += j + 1 - lo;
  }
  return total;
};

module.exports = { totalScore };
