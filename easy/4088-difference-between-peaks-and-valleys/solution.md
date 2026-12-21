# 4088. Difference Between Peaks and Valleys

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/difference-between-peaks-and-valleys/)

## What is asked
Inner positions strictly above both neighbours are peaks, inner positions strictly below both are valleys. Return the sum of peak values minus the sum of valley values.

## Idea
Each inner index can be classified by looking at its two neighbours, so one pass adds peaks and subtracts valleys. Equal neighbours make an index neither.

## Steps
1. For every `i` from 1 to `n - 2`: add `nums[i]` if it is a strict local maximum, subtract it if it is a strict local minimum.
2. Return the result.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
