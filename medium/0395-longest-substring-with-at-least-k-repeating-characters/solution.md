# 395. Longest Substring with At Least K Repeating Characters

**Difficulty:** Medium · **Tags:** Hash Table, String, Divide and Conquer, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest substring in which every letter that appears, appears at least `k` times.

## Idea

Count the letters of the current range. A letter that occurs fewer than `k` times in the whole range cannot be part of any valid substring of that range (any substring holds even fewer copies). So such letters act as walls: the answer lies entirely in one of the pieces between them, and each piece is solved the same way. If the range has no such letter, the whole range is valid.

A plain sliding window does not work directly because "valid" is not monotone when the window grows. (An alternative is to run one sliding window per possible number of distinct letters, 1 to 26.)

## Steps

1. `solve(lo, hi)`: if the range is shorter than `k`, return 0.
2. Count letters in `s[lo:hi]`.
3. Split the range at every position whose letter count is below `k`, solving each piece recursively and keeping the maximum.
4. If there was no split, return `hi - lo`.

## Complexity

- **Time:** O(26 · n). Each recursion level removes at least one letter from the pieces below it, so there are at most 26 levels, and each level does O(n) work in total.
- **Space:** O(26) recursion depth plus the counters.
