# 2348. Number of Zero-Filled Subarrays

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/number-of-zero-filled-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays made only of zeros.

## Idea

Count subarrays by their last index. If the current element is a zero and it ends a run of `run` consecutive zeros, then exactly `run` all-zero subarrays end here (starting at each zero of the run). A nonzero element ends none and resets the run. Summing over all indices gives the answer, which equals `L · (L + 1) / 2` for every maximal run of length `L`.

The total can exceed 32 bits (a long run of zeros gives about `n^2 / 2`), so use a 64-bit counter.

## Steps

1. Keep `run = 0` and `total = 0`.
2. For each element: if it is zero, `run += 1`, else `run = 0`.
3. Add `run` to `total`.
4. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
