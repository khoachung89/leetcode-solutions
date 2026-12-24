# 2916. Subarrays Distinct Element Sum of Squares II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same quantity as part I (sum over all subarrays of the squared number of distinct values, here modulo `10^9 + 7`), but the array can hold up to 10^5 values, so the quadratic scan is too slow.

## Idea

Sweep the right end `r`. For every left end `l <= r` keep `cnt[l]`, the number of distinct values in `nums[l..r]`. When `nums[r]` arrives and its previous occurrence is at `p` (or none), exactly the left ends `p+1..r` gain one new distinct value, and nothing else changes. Since `(c + 1)^2 - c^2 = 2c + 1`, the sum of squares over all left ends grows by `2 * (cnt[p+1] + ... + cnt[r]) + (r - p)`. So we only need **range add** (+1 on `p+1..r`) and **range sum** over `cnt`, which two Fenwick trees (or a lazy segment tree) give in O(log n). After each step, the sum of squares is the contribution of all subarrays ending at `r`; add it to the answer.

## Steps

1. Keep two Fenwick trees `b1`, `b2` for range add / range sum over `cnt` (1-based), a map `last` of previous positions, `squares = 0`, `ans = 0`.
2. For `r = 1..n` with value `x` and `p = last[x]` (0 if new):
   - `squares += 2 * sum(cnt[p+1..r]) + (r - p)`;
   - add 1 to `cnt[p+1..r]`;
   - `last[x] = r`, `ans += squares` (all modulo `10^9 + 7`).
3. Return `ans`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
