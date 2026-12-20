const MOD = 1000000007;

// (a * b) % MOD without losing precision in doubles
function mulMod(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var numOfWays = function (nums) {
  const n = nums.length;
  // Pascal's triangle: comb[a][b] = C(a, b) mod MOD
  const comb = [];
  for (let a = 0; a <= n; a++) {
    comb.push(new Array(a + 1).fill(0));
    comb[a][0] = 1;
    for (let b = 1; b <= a; b++) {
      comb[a][b] = ((b <= a - 1 ? comb[a - 1][b] : 0) + comb[a - 1][b - 1]) % MOD;
    }
  }

  // orders of arr (first element fixed as root) that build the same BST
  const ways = (arr) => {
    if (arr.length <= 2) return 1;
    const root = arr[0];
    const left = arr.filter((x) => x < root);
    const right = arr.filter((x) => x > root);
    return mulMod(mulMod(comb[arr.length - 1][left.length], ways(left)), ways(right));
  };

  return (ways(nums) - 1 + MOD) % MOD;
};

module.exports = { numOfWays };
