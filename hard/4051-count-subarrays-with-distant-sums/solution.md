# 4051. Count Subarrays with Distant Sums

**Difficulty:** Hard · **Tags:** Array, Binary Search, Binary Indexed Tree, Segment Tree, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-distant-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the non-empty subarrays whose sum differs from `goal` by at least `k` (in absolute value). Values may be negative.

## Idea
With prefix sums `P`, the subarray `(i, j]` has sum `P[j] - P[i]`. The condition `|P[j] - P[i] - goal| >= k` splits into two disjoint cases when `k > 0`:
- `P[j] - P[i] >= goal + k`, i.e. `P[i] <= P[j] - (goal + k)`;
- `P[j] - P[i] <= goal - k`, i.e. `P[i] >= P[j] - (goal - k)`.

When `k = 0` every subarray qualifies, so the answer is `n(n+1)/2` (the two cases would overlap there).

Because numbers can be negative, prefix sums are not monotonic and two pointers do not apply. Instead, sweep `j` from left to right, keep all earlier prefix sums in a Fenwick tree indexed by their rank among the sorted distinct prefix sums, and answer each case with one prefix-count query found by binary search.

## Steps
1. If `k == 0`, return `n(n+1)/2`.
2. Build the prefix sums (64-bit) and the sorted list of their distinct values.
3. For each prefix `p` in order: add the number of stored prefixes `<= p - goal - k`, then the number of stored prefixes `>= p - goal + k`; then insert `p`.
4. Return the total.

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
