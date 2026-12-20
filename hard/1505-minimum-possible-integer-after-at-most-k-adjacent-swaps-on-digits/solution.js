/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var minInteger = function (num, k) {
  const n = num.length;
  const where = Array.from({ length: 10 }, () => []); // positions of each digit, left to right
  for (let i = 0; i < n; i++) where[num.charCodeAt(i) - 48].push(i);
  const head = new Array(10).fill(0); // next unused index into where[d]
  const tree = new Array(n + 1).fill(0); // Fenwick tree: 1 = position already moved out

  const movedBefore = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const mark = (i) => {
    for (i++; i <= n; i += i & -i) tree[i]++;
  };

  const out = [];
  for (let step = 0; step < n; step++) {
    for (let d = 0; d < 10; d++) {
      if (head[d] < where[d].length) {
        const pos = where[d][head[d]];
        const cost = pos - movedBefore(pos); // digits still standing in front of it
        if (cost <= k) {
          k -= cost;
          head[d]++;
          mark(pos);
          out.push(String.fromCharCode(48 + d));
          break;
        }
      }
    }
  }
  return out.join("");
};

module.exports = { minInteger };
