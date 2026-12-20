/**
 * @param {number[]} arr
 * @return {number}
 */
var oddEvenJumps = function (arr) {
  const n = arr.length;

  // Visit indices in the order of their jump preference, with a stack of indices still
  // waiting for a target: an index later in the order and to the right is the target.
  const nextTargets = (order) => {
    const target = new Array(n).fill(-1);
    const stack = [];
    for (const j of order) {
      while (stack.length && stack[stack.length - 1] < j) target[stack.pop()] = j;
      stack.push(j);
    }
    return target;
  };

  const idx = [...Array(n).keys()];
  const higher = nextTargets(idx.slice().sort((a, b) => arr[a] - arr[b] || a - b));
  const lower = nextTargets(idx.slice().sort((a, b) => arr[b] - arr[a] || a - b));

  const odd = new Array(n).fill(false);
  const even = new Array(n).fill(false);
  odd[n - 1] = even[n - 1] = true;
  let count = 1;
  for (let i = n - 2; i >= 0; i--) {
    if (higher[i] !== -1) odd[i] = even[higher[i]];
    if (lower[i] !== -1) even[i] = odd[lower[i]];
    if (odd[i]) count++;
  }
  return count;
};

module.exports = { oddEvenJumps };
