/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function (nums) {
  const NEG = -Infinity;
  // aPlus / aMinus: best piece ending here with this element counted +/-, nothing deleted.
  // bPlus / bMinus: the same, with one element inside the piece deleted.
  let aPlus = NEG, aMinus = NEG, bPlus = NEG, bMinus = NEG;
  let prevAPlus = NEG, prevAMinus = NEG; // a-values two steps back
  let best = NEG;
  for (const x of nums) {
    const naPlus = Math.max(x, aMinus + x);
    const naMinus = aPlus - x;
    const nbPlus = Math.max(bMinus, prevAMinus) + x;
    const nbMinus = Math.max(bPlus, prevAPlus) - x;
    prevAPlus = aPlus;
    prevAMinus = aMinus;
    aPlus = naPlus;
    aMinus = naMinus;
    bPlus = nbPlus;
    bMinus = nbMinus;
    best = Math.max(best, aPlus, aMinus, bPlus, bMinus);
  }
  return best; // |sum| <= 1e10, exact as a double
};

module.exports = { maxAlternatingSum };
