# 4089. Count Subarrays With Loose Bounds

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-loose-bounds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the subarrays whose every element lies in `[minK, maxK]`.

## Idea
An element outside the range splits the array; inside a run of in-range elements every subarray qualifies. Counting by right end: if the current run has length `L` when we reach index `i`, exactly `L` qualifying subarrays end at `i`. The total can exceed 32 bits, so use a 64-bit counter. If `minK > maxK` nothing is in range and the answer is 0.

## Steps
1. Keep `run` = length of the current in-range streak.
2. For each element: if in range, increment `run` and add it to the total; otherwise reset `run` to 0.
3. Return the total.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
