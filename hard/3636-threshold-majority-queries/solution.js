/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var subarrayMajority = function (nums, queries) {
  const n = nums.length;
  // compress values; ids are ordered like the values, so a smaller id is a smaller value
  const vals = [...new Set(nums)].sort((x, y) => x - y);
  const rank = new Map();
  vals.forEach((v, i) => rank.set(v, i));
  const a = nums.map((x) => rank.get(x));
  const cnt = new Int32Array(vals.length);
  const size = Math.max(1, Math.floor(Math.sqrt(n)));
  const ans = new Array(queries.length).fill(-1);
  const groups = new Map();

  for (let qi = 0; qi < queries.length; qi++) {
    const [l, r, t] = queries[qi];
    if (Math.floor(l / size) === Math.floor(r / size)) {
      // short query: count directly
      let bc = 0, bv = -1;
      for (let i = l; i <= r; i++) {
        const x = a[i];
        cnt[x]++;
        if (cnt[x] > bc || (cnt[x] === bc && x < bv)) { bc = cnt[x]; bv = x; }
      }
      for (let i = l; i <= r; i++) cnt[a[i]]--;
      ans[qi] = bc >= t ? vals[bv] : -1;
    } else {
      const b = Math.floor(l / size);
      if (!groups.has(b)) groups.set(b, []);
      groups.get(b).push(qi);
    }
  }

  // rollback Mo: queries sharing a left block, sorted by right end
  for (const [b, qs] of groups) {
    qs.sort((p, q) => queries[p][1] - queries[q][1]);
    const blockEnd = Math.min(n, (b + 1) * size); // first index after the block
    let r = blockEnd - 1;
    let bc = 0, bv = -1;
    for (const qi of qs) {
      const [l, qr, t] = queries[qi];
      while (r < qr) {
        r++;
        const x = a[r];
        cnt[x]++;
        if (cnt[x] > bc || (cnt[x] === bc && x < bv)) { bc = cnt[x]; bv = x; }
      }
      // add the left part temporarily
      let sc = bc, sv = bv;
      for (let i = l; i < blockEnd; i++) {
        const x = a[i];
        cnt[x]++;
        if (cnt[x] > sc || (cnt[x] === sc && x < sv)) { sc = cnt[x]; sv = x; }
      }
      ans[qi] = sc >= t ? vals[sv] : -1;
      for (let i = l; i < blockEnd; i++) cnt[a[i]]--;
    }
    for (let i = blockEnd; i <= r; i++) cnt[a[i]]--;
  }
  return ans;
};

module.exports = { subarrayMajority };
