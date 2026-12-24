# 4064. Longest Subarray Divisible by K with At Most One Negation II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same task as part I (longest subarray whose sum becomes a multiple of `k` after negating at most one of its elements), but `n` is up to 10^5 while `k` is at most 3000.

## Idea
Work with prefix residues `P[0..n]`. The subarray of elements `l..r-1` has sum `P[r] - P[l]`, and negating element `m` inside it (`l <= m < r`) subtracts `c = 2 * nums[m] mod k`. So we need `P[r] - P[l] == c (mod k)` for the residue `c` of some element strictly between the two cut points.

- **No negation:** pairs of equal residues; the longest uses the first and last occurrence of each residue.
- **With negation, fixed `c`:** let `M_c` be the positions of elements whose doubled value is `c`. For a residue pair `(v, v + c)` the best cut points are the **first** occurrence of `v` and the **last** occurrence of `v + c`: widening a window only makes it easier to contain a position of `M_c`. So for each residue `v` we only check whether the smallest position of `M_c` at or after `first[v]` is before `last[v + c]`.

Sorting the residues by `first[v]` lets one pointer walk `M_c` instead of a binary search per residue. Each distinct `c` costs O(k + |M_c|), and there are at most `k` distinct values of `c`, so the whole thing is O(k^2 + n), which fits `k <= 3000`. A residue whose `first` already leaves no room to beat the current best stops the scan early.

## Steps
1. Compute prefix residues and `first[v]`, `last[v]` for every residue `v` (position 0 has residue 0).
2. Answer at least `max(last[v] - first[v])`.
3. Group element indices by `c = 2 * nums[i] mod k`.
4. Sort the present residues by `first`. For each group, walk them in that order with a pointer into the group: find the first index `m >= first[v]`; if `last[(v + c) mod k] > m`, the window `last - first` is valid.
5. Return the best length (0 if nothing is valid).

## Complexity
- **Time:** O(k^2 + n + k log k).
- **Space:** O(n + k).
