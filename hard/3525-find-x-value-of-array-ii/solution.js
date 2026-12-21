/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var resultArray = function (nums, k, queries) {
  const n = nums.length;
  let size = 1;
  while (size < n) size *= 2;
  // prod[node] = product % k of the segment; cnt[node * k + r] = prefixes with product % k == r
  const prod = new Array(2 * size).fill(1 % k);
  const cnt = new Array(2 * size * k).fill(0);

  const setLeaf = (i, v) => {
    const node = size + i;
    for (let r = 0; r < k; r++) cnt[node * k + r] = 0;
    prod[node] = v % k;
    cnt[node * k + (v % k)] = 1;
  };
  const pull = (node) => {
    const a = 2 * node;
    const b = 2 * node + 1;
    const pa = prod[a];
    prod[node] = (pa * prod[b]) % k;
    for (let r = 0; r < k; r++) cnt[node * k + r] = cnt[a * k + r];
    for (let r = 0; r < k; r++) cnt[node * k + ((pa * r) % k)] += cnt[b * k + r];
  };

  for (let i = 0; i < n; i++) setLeaf(i, nums[i]);
  for (let node = size - 1; node >= 1; node--) pull(node);

  const answers = [];
  for (const [index, value, start, x] of queries) {
    setLeaf(index, value);
    for (let node = (size + index) >> 1; node >= 1; node >>= 1) pull(node);

    // collect the nodes covering [start, n - 1] in left-to-right order
    const leftParts = [];
    const rightParts = [];
    let lo = start + size;
    let hi = n + size;
    while (lo < hi) {
      if (lo & 1) leftParts.push(lo++);
      if (hi & 1) rightParts.push(--hi);
      lo >>= 1;
      hi >>= 1;
    }
    const parts = leftParts.concat(rightParts.reverse());
    let accProd = 1 % k;
    let acc = new Array(k).fill(0);
    for (const node of parts) {
      for (let r = 0; r < k; r++) acc[(accProd * r) % k] += cnt[node * k + r];
      accProd = (accProd * prod[node]) % k;
    }
    answers.push(acc[x]);
  }
  return answers;
};

module.exports = { resultArray };
