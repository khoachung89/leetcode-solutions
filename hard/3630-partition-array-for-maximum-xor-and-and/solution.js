/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeXorAndXor = function (nums) {
  const n = nums.length;
  const size = 1 << n, full = size - 1;
  // AND and XOR of every subset, built from the subset without its lowest bit
  const andOf = new Int32Array(size), xorOf = new Int32Array(size);
  const idxOfLow = (low) => 31 - Math.clz32(low);
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask, i = idxOfLow(low), rest = mask ^ low;
    xorOf[mask] = xorOf[rest] ^ nums[i];
    andOf[mask] = rest === 0 ? nums[i] : andOf[rest] & nums[i];
  }
  let best = 0;
  const basis = new Int32Array(31); // basis[b]: vector whose top bit is b (0 = empty)
  for (let b = 0; b < size; b++) {
    const r = full ^ b, t = xorOf[r], keep = ~t;
    basis.fill(0);
    // linear basis of the remaining numbers restricted to bits where t is 0
    for (let m = r; m; ) {
      const low = m & -m;
      m ^= low;
      let x = nums[idxOfLow(low)] & keep;
      for (let bit = 30; bit >= 0 && x; bit--) {
        if (((x >> bit) & 1) === 0) continue;
        if (basis[bit] === 0) { basis[bit] = x; x = 0; }
        else x ^= basis[bit];
      }
    }
    let mx = 0;
    for (let bit = 30; bit >= 0; bit--) if (basis[bit] && (mx ^ basis[bit]) > mx) mx ^= basis[bit];
    // XOR(A) + XOR(C) = t + 2 * (bits of XOR(A) outside t)
    const cand = andOf[b] + t + 2 * mx;
    if (cand > best) best = cand;
  }
  return best;
};

module.exports = { maximizeXorAndXor };
