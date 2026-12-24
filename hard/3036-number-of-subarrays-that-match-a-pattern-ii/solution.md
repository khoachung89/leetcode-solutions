# 3036. Number of Subarrays That Match a Pattern II

**Difficulty:** Hard · **Tags:** Array, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as 3034 (count windows of `nums` whose up/equal/down steps follow `pattern`), but `nums` can hold up to 10^6 values, so checking every window is too slow.

## Idea

Turn `nums` into a "text" of `n - 1` symbols: the sign of each step (`-1`, `0`, `1`). A window matches exactly when `pattern` occurs in that text at the window's start. So the task is counting (overlapping) occurrences of one sequence in another, which KMP does in linear time. The text never has to be stored: each sign is computed as KMP reads it.

## Steps

1. Build KMP's failure function for `pattern`.
2. Scan `i = 0..n-2`, computing `c = sign(nums[i+1] - nums[i])` and advancing the KMP state `j`.
3. Whenever `j` reaches `m`, count a match and fall back to `fail[m-1]` so overlapping matches are found.

## Complexity

- **Time:** O(n + m).
- **Space:** O(m) for the failure function.
