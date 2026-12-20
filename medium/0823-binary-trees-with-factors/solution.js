const MOD = 1_000_000_007;

// (a * b) % MOD without exceeding 2^53 (a, b < MOD).
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

/**
 * @param {number[]} arr
 * @return {number}
 */
var numFactoredBinaryTrees = function (arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const ways = new Map(); // value -> number of trees rooted at that value
  let answer = 0;
  for (let i = 0; i < sorted.length; i++) {
    const root = sorted[i];
    let total = 1; // the single-node tree
    for (let j = 0; j < i; j++) {
      const left = sorted[j];
      if (root % left !== 0) continue;
      const right = root / left;
      if (ways.has(right)) total = (total + mulMod(ways.get(left), ways.get(right))) % MOD;
    }
    ways.set(root, total);
    answer = (answer + total) % MOD;
  }
  return answer;
};

module.exports = { numFactoredBinaryTrees };
