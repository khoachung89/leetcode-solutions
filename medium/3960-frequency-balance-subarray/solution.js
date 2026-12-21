/**
 * @param {number[]} nums
 * @return {number}
 */
var getLength = function (nums) {
  const ids = new Map();
  const a = nums.map((x) => {
    if (!ids.has(x)) ids.set(x, ids.size);
    return ids.get(x);
  });
  const n = a.length, m = ids.size;
  let best = 0;
  for (let i = 0; i < n; i++) {
    const count = new Int32Array(m);      // value -> occurrences in nums[i..j]
    const freqOf = new Int32Array(n + 2); // occurrences -> number of values
    let distinct = 0, top = 0;
    for (let j = i; j < n; j++) {
      const c = count[a[j]];
      if (c === 0) distinct++;
      else freqOf[c]--;
      count[a[j]] = c + 1;
      freqOf[c + 1]++;
      top = Math.max(top, c + 1);
      const ok = distinct === 1 ||
        (top % 2 === 0 && freqOf[top] > 0 && freqOf[top / 2] > 0 &&
          freqOf[top] + freqOf[top / 2] === distinct);
      if (ok) best = Math.max(best, j - i + 1);
    }
  }
  return best;
};

module.exports = { getLength };
