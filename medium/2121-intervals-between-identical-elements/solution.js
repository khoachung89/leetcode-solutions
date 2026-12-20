/**
 * @param {number[]} arr
 * @return {number[]}
 */
var getDistances = function (arr) {
  const groups = new Map(); // value -> indices in increasing order
  arr.forEach((v, i) => {
    if (!groups.has(v)) groups.set(v, []);
    groups.get(v).push(i);
  });

  const result = new Array(arr.length).fill(0);
  for (const idx of groups.values()) {
    let total = 0;
    for (const i of idx) total += i;
    let before = 0; // sum of the indices to the left of the current one
    const cnt = idx.length;
    for (let k = 0; k < cnt; k++) {
      const i = idx[k];
      const after = total - before - i;
      result[i] = i * k - before + (after - i * (cnt - k - 1));
      before += i;
    }
  }
  return result;
};

module.exports = { getDistances };
