/**
 * @param {number[]} arr
 * @return {number}
 */
var countTriplets = function (arr) {
  // Equal prefix xors at indexes a < t give t - a - 1 triplets (every middle cut j works).
  const count = new Map([[0, 1]]);
  const indexSum = new Map([[0, 0]]);
  let prefix = 0;
  let total = 0;
  for (let t = 1; t <= arr.length; t++) {
    prefix ^= arr[t - 1];
    const c = count.get(prefix) || 0;
    total += c * (t - 1) - (indexSum.get(prefix) || 0);
    count.set(prefix, c + 1);
    indexSum.set(prefix, (indexSum.get(prefix) || 0) + t);
  }
  return total;
};

module.exports = { countTriplets };
