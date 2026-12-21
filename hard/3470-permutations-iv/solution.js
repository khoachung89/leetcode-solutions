const CAP = 2e15; // anything above the largest k behaves the same

const mul = (a, b) => (a > CAP / b ? CAP : Math.min(CAP, a * b));

/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var permute = function (n, k) {
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(mul(fact[i - 1], i));

  const used = new Array(n + 1).fill(false);
  let odds = Math.ceil(n / 2), evens = Math.floor(n / 2);
  const result = [];
  let need = -1; // parity required next; -1 means free (first position)
  for (let pos = 0; pos < n; pos++) {
    let placed = false;
    for (let v = 1; v <= n; v++) {
      const par = v % 2;
      if (used[v] || (need !== -1 && par !== need)) continue;
      const o = odds - par, e = evens - (1 - par);
      // The rest must alternate starting with the other parity.
      if (par === 1 && o !== e && o !== e - 1) continue;
      if (par === 0 && e !== o && e !== o - 1) continue;
      const count = mul(fact[o], fact[e]);
      if (k > count) {
        k -= count;
        continue;
      }
      used[v] = true;
      result.push(v);
      odds = o;
      evens = e;
      need = 1 - par;
      placed = true;
      break;
    }
    if (!placed) return [];
  }
  return result;
};

module.exports = { permute };
