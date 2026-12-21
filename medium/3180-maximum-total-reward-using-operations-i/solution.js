/**
 * @param {number[]} rewardValues
 * @return {number}
 */
var maxTotalReward = function (rewardValues) {
  const vals = [...new Set(rewardValues)].sort((a, b) => a - b);
  const m = vals[vals.length - 1];
  const bits = new Uint32Array((2 * m >>> 5) + 2); // bit s set when total s is reachable
  bits[0] = 1;
  for (const v of vals) {
    // v may be added only to totals below v: copy bits [0, v) shifted up by v
    const ws = v >>> 5, bs = v & 31, last = (v - 1) >>> 5;
    for (let w = last; w >= 0; w--) {
      let src = bits[w];
      if (w === last) src &= 0xffffffff >>> (32 - (v - (w << 5)));
      if (src === 0) continue;
      bits[w + ws] |= src << bs;
      if (bs) bits[w + ws + 1] |= src >>> (32 - bs);
    }
  }
  for (let w = bits.length - 1; w >= 0; w--) {
    if (bits[w]) return w * 32 + 31 - Math.clz32(bits[w]);
  }
  return 0;
};

module.exports = { maxTotalReward };
