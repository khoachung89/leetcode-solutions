/**
 * @param {number[]} digits
 * @return {string}
 */
var largestMultipleOfThree = function (digits) {
  const count = new Array(10).fill(0);
  let sum = 0;
  for (const d of digits) {
    count[d]++;
    sum += d;
  }
  const r = sum % 3;

  // Remove the k smallest digits whose value % 3 == mod.
  const drop = (mod, k) => {
    for (let d = mod; d < 10; d += 3) {
      while (k > 0 && count[d] > 0) {
        count[d]--;
        k--;
      }
    }
    return k === 0;
  };

  // One digit of residue r is missing: drop two of residue 3 - r instead.
  if (r !== 0 && !drop(r, 1)) drop(3 - r, 2);
  let result = "";
  for (let d = 9; d >= 0; d--) result += String(d).repeat(count[d]);
  if (result.length > 0 && result[0] === "0") return "0";
  return result;
};

module.exports = { largestMultipleOfThree };
