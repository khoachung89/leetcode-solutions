# 1713. Minimum Operations to Make a Subsequence

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Greedy, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`target` holds distinct integers. You may insert any integers anywhere in `arr`. Return the fewest insertions needed so that `target` appears in `arr` as a subsequence.

## Idea

Whatever part of `target` already appears in `arr` as a subsequence can be kept; every other element of `target` must be inserted. So the answer is `len(target)` minus the longest common subsequence of the two arrays.

The general LCS is O(n·m), too slow. But `target` has **distinct** values, so each value of `arr` that occurs in `target` maps to one index there. A common subsequence is then exactly a run of `arr` elements whose target indices strictly **increase**. The LCS becomes a longest increasing subsequence over those indices, which patience sorting with binary search finds in O(m log n).

## Steps

1. Build `pos`: value of `target` -> its index.
2. Walk `arr`; skip values not in `target`, map the rest to `i = pos[v]`.
3. Keep `tails`, where `tails[L]` is the smallest possible last index of an increasing run of length `L + 1`. Binary-search the first entry `>= i`; replace it, or append if there is none.
4. Return `len(target) - len(tails)`.

## Complexity

- **Time:** O(n + m log n) for `n = len(target)`, `m = len(arr)`.
- **Space:** O(n) for the map and `tails`.
