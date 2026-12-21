/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
  const n = nums.length;
  const evens = [];
  for (let i = 0; i < n; i++) if (nums[i] % 2 === 0) evens.push(i);
  let best = -1;
  // evens go to indexes start, start + 2, ...; each keeps its relative order
  for (const start of [0, 1]) {
    const need = Math.floor((n - start + 1) / 2); // how many even slots this pattern has
    if (evens.length !== need) continue;
    let cost = 0;
    for (let i = 0; i < evens.length; i++) cost += Math.abs(evens[i] - (start + 2 * i));
    if (best === -1 || cost < best) best = cost;
  }
  return best;
};

module.exports = { minSwaps };
