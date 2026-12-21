/**
 * @param {number} n
 * @return {number}
 */
var countNoZeroPairs = function (n) {
  const digits = String(n).split("").reverse().map(Number); // least significant first
  const L = digits.length;
  const nonZero = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let total = 0;
  // fix how many digits a and b have; inside its length a number uses digits 1..9
  for (let la = 1; la <= L; la++) {
    for (let lb = 1; lb <= L; lb++) {
      let ways = [1, 0]; // ways[carry] after the processed columns
      for (let i = 0; i < L; i++) {
        const da = i < la ? nonZero : [0];
        const db = i < lb ? nonZero : [0];
        const nxt = [0, 0];
        for (let carry = 0; carry < 2; carry++) {
          if (ways[carry] === 0) continue;
          for (const x of da) {
            for (const y of db) {
              const s = x + y + carry;
              if (s % 10 === digits[i]) nxt[Math.floor(s / 10)] += ways[carry];
            }
          }
        }
        ways = nxt;
      }
      total += ways[0]; // no carry may leave the top column
    }
  }
  return total;
};

module.exports = { countNoZeroPairs };
