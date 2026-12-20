function widestGap(length, cuts) {
  const sorted = [...cuts].sort((a, b) => a - b);
  let best = Math.max(sorted[0], length - sorted[sorted.length - 1]);
  for (let i = 1; i < sorted.length; i++) {
    best = Math.max(best, sorted[i] - sorted[i - 1]);
  }
  return best;
}

function maxArea(h, w, horizontalCuts, verticalCuts) {
  const MOD = 1000000007n;
  // The product can reach 10^18, beyond exact double range, so multiply as BigInt.
  const area = BigInt(widestGap(h, horizontalCuts)) * BigInt(widestGap(w, verticalCuts));
  return Number(area % MOD);
}

module.exports = { maxArea };
