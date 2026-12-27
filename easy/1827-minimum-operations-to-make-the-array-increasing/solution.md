# 1827. Minimum Operations to Make the Array Increasing

**Difficulty:** Easy · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
One operation adds 1 to an element. Return the fewest operations that make the array strictly increasing.

## Idea
Elements can only go up, so the first element should stay as it is, and each later element should become the smallest value allowed: just above its (already fixed) predecessor, or itself if it is already larger. Raising any element more than needed costs more now and only forces later elements higher.

## Steps
1. `prev = nums[0]`, `ops = 0`.
2. For each later `x`: `need = max(x, prev + 1)`; add `need - x` to `ops`; set `prev = need`.
3. Return `ops`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
