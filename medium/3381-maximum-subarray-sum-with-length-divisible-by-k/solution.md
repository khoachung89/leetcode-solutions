# 3381. Maximum Subarray Sum With Length Divisible by K

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-sum-with-length-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the largest sum of a contiguous subarray whose length is a multiple of `k`.

## Idea

With prefix sums `P`, the subarray `(i, j]` has sum `P[j] - P[i]` and length `j - i`; the length is a multiple of `k` exactly when `i` and `j` are congruent mod `k`. So for each end `j` we want the smallest earlier prefix in the same residue class. Keep the minimum prefix per residue while scanning, just like the classic best-time-to-buy idea split into `k` buckets.

## Steps

1. `minPre[r]` is the smallest prefix sum seen at an index `i` with `i mod k == r`; start with `minPre[0] = 0` (the empty prefix) and the rest at infinity.
2. Scan `j = 1..n`, update the prefix sum, let `r = j mod k`.
3. If `minPre[r]` is set, update the answer with `P[j] - minPre[r]`; then lower `minPre[r]` to `P[j]`.
4. Return the best value (use 64-bit integers).

## Complexity

- **Time:** O(n).
- **Space:** O(k).
