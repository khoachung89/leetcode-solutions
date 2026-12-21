// Every binary palindrome below 2^32, in increasing order (0 included).
function buildPalindromes() {
  const out = [0];
  for (let len = 1; len <= 32; len++) {
    const half = (len + 1) >> 1;
    for (let h = 2 ** (half - 1); h < 2 ** half; h++) {
      const s = h.toString(2); // the leading half starts with a 1
      const tail = (len % 2 === 0 ? s : s.slice(0, -1)).split("").reverse().join("");
      out.push(parseInt(s + tail, 2));
    }
  }
  return out;
}

const PALS = buildPalindromes();

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minOperations = function (nums) {
  return nums.map((x) => {
    let lo = 0, hi = PALS.length - 1; // first palindrome >= x
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (PALS[mid] >= x) hi = mid;
      else lo = mid + 1;
    }
    let best = PALS[lo] - x;
    if (lo > 0) best = Math.min(best, x - PALS[lo - 1]);
    return best;
  });
};

module.exports = { minOperations };
