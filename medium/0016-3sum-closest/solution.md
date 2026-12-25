# 16. 3Sum Closest

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/3sum-closest/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three entries of an integer array whose sum lies as near as possible to a given target, and return that sum. The nearest sum is guaranteed to be unique.

## Idea

This is the same shape as 3Sum, but instead of looking for an exact zero we keep the best sum seen so far. After sorting, for a fixed first element the two pointers tell us which way to move: if the current sum is below the target, only a larger middle value can bring it closer, so move `lo` right; if it is above, move `hi` left. Every sum we pass through is a candidate for "closest".

## Steps

1. Sort the array and start with `best` = sum of the first three elements.
2. For each anchor index `i`, set `lo = i + 1`, `hi = n - 1`.
3. While `lo < hi`:
   - Compute `total`. If it is nearer to `target` than `best`, replace `best`.
   - If `total < target`, move `lo` right; if `total > target`, move `hi` left.
   - If `total == target`, return it right away; nothing can be closer.
4. Return `best`.

## Complexity

- **Time:** O(n²): sorting plus a linear scan for each anchor.
- **Space:** O(1) extra (apart from what the sort uses).
