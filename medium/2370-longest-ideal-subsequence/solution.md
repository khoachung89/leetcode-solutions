# 2370. Longest Ideal Subsequence

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-ideal-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a lowercase string pick a subsequence in which every two neighbouring letters are at most `k` apart in the alphabet. Return the greatest length such a subsequence can have.

## Idea

This looks like longest increasing subsequence, which suggests an O(n^2) DP over pairs of positions. But to extend a subsequence we only need to know its **last letter**, not where it ended. So keep `best[c]`, the longest valid subsequence seen so far that ends with letter `c`. A new letter `c` can follow any subsequence whose last letter lies in `[c - k, c + k]`, so `best[c] = 1 + max(best[c-k .. c+k])`. With only 26 letters each step costs O(26), independent of `n`.

Overwriting `best[c]` is safe: the new value is never smaller, because the window around `c` includes `c` itself.

## Steps

1. `best` = 26 zeros.
2. For each letter `c` of `s`: take the max of `best` over letters `max(0, c-k) .. min(25, c+k)`, add 1, store in `best[c]`.
3. Return the max of `best`.

## Complexity

- **Time:** O(26 · n) = O(n).
- **Space:** O(26) = O(1).
