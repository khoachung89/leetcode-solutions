# 646. Maximum Length of Pair Chain

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy, Sorting, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/maximum-length-of-pair-chain/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each pair `[left, right]` has `left < right`. A pair can follow another when its left value is strictly greater than the other's right value. Using the pairs in any order, return the length of the longest chain.

## Idea

This is interval scheduling: pick as many non-overlapping intervals as possible. An O(n²) DP like longest increasing subsequence works, but the greedy rule is better: always take the pair that **ends earliest** among those that can still follow. Ending early leaves the most room for the rest, and an exchange argument shows that any optimal chain can be rewritten to start with that pair.

## Steps

1. Sort the pairs by their right value.
2. Keep `lastEnd = -∞` and a counter.
3. For each pair in order, if `left > lastEnd`, take it: increase the counter and set `lastEnd = right`.
4. Return the counter.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
