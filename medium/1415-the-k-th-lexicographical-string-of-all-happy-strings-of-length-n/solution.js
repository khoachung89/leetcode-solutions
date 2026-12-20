/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getHappyString = function (n, k) {
  let block = 1 << (n - 1); // happy strings that share a fixed first letter
  if (k > 3 * block) return "";
  k -= 1; // 0-based rank
  const out = ["abc"[Math.floor(k / block)]];
  k %= block;
  for (let i = 1; i < n; i++) {
    block >>= 1;
    const options = [..."abc"].filter((c) => c !== out[out.length - 1]);
    out.push(options[Math.floor(k / block)]);
    k %= block;
  }
  return out.join("");
};

module.exports = { getHappyString };
