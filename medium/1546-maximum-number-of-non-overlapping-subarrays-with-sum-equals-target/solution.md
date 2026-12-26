# 1546. Maximum Number of Non-Overlapping Subarrays With Sum Equals Target

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose as many non-empty contiguous pieces of an integer array as possible, no two sharing an index, so that each piece sums to a given target. Return how many.

## Idea

This is interval scheduling: among all subarrays with the right sum, picking the one that **ends earliest** never hurts, because it leaves the most room for the rest. A subarray ending at `i` with sum `target` exists exactly when some earlier prefix sum equals `prefix[i] - target`. To stay non-overlapping, only prefix sums seen after the last chosen piece ended may be used, so the set is reset each time we take a piece.

## Steps

1. `seen = {0}`, `prefix = 0`, `count = 0`.
2. For each element add it to `prefix`.
3. If `prefix - target` is in `seen`, a valid piece ends here: increase `count` and reset `seen = {prefix}`.
4. Otherwise add `prefix` to `seen`.
5. Return `count`.

## Complexity

- **Time:** O(n) on average.
- **Space:** O(n) for the set.
