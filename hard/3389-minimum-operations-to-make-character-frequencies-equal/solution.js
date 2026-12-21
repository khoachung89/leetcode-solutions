/**
 * @param {string} s
 * @return {number}
 */
var makeStringGood = function (s) {
  const cnt = new Array(26).fill(0);
  for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
  let best = s.length; // delete everything
  const maxCount = Math.max(...cnt);
  for (let t = 1; t <= maxCount; t++) {
    // previous letter became 0 (zero*) or became t (t*): cost so far and deleted surplus
    let zeroCost = 0, zeroSur = 0; // imaginary letter before 'a'
    let tCost = Infinity, tSur = 0;
    for (const c of cnt) {
      const next = [];
      for (const goal of [0, t]) {
        let cost;
        if (c >= goal) {
          cost = Math.min(zeroCost, tCost) + c - goal;
        } else {
          const need = goal - c;
          // shifting a deleted surplus char of the previous letter here saves one insert
          cost = Math.min(zeroCost + need - Math.min(zeroSur, need),
                          tCost + need - Math.min(tSur, need));
        }
        next.push([cost, c > goal ? c - goal : 0]);
      }
      [[zeroCost, zeroSur], [tCost, tSur]] = next;
    }
    best = Math.min(best, zeroCost, tCost);
  }
  return best;
};

module.exports = { makeStringGood };
