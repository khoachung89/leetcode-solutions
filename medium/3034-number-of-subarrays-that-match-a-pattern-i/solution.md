# 3034. Number of Subarrays That Match a Pattern I

**Difficulty:** Medium · **Tags:** Array, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`pattern` has `m` entries from `{-1, 0, 1}` describing whether each next element goes down, stays equal or goes up. Count the windows of `m + 1` consecutive elements of `nums` whose step-by-step comparisons follow `pattern` exactly.

## Idea

With `n ≤ 100` a direct check is enough: for every starting index compare each pair of neighbours with the matching pattern entry. The sign of `nums[i+1] - nums[i]` is the step's code. (The large version, 3036, turns these signs into a text and runs KMP on it.)

## Steps

1. For each start `s` with `s + m < n`:
2. For `k = 0..m-1`, compute `sign(nums[s+k+1] - nums[s+k])` and stop at the first mismatch with `pattern[k]`.
3. Count the starts that never mismatch.

## Complexity

- **Time:** O(n · m).
- **Space:** O(1).
