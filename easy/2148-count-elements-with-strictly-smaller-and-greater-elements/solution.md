# 2148. Count Elements With Strictly Smaller and Greater Elements

**Difficulty:** Easy · **Tags:** Array, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the entries of an array for which the array holds at least one strictly smaller value and at least one strictly larger value.

## Idea

Something smaller exists unless the value is the minimum; something larger exists unless it is the maximum. So an entry counts exactly when `min < x < max`. Duplicates of the minimum or maximum are all excluded, and when all values are equal nothing counts.

## Steps

1. Find the minimum `lo` and maximum `hi`.
2. Count entries with `lo < x < hi`.

## Complexity

- **Time:** O(n), two passes (no sort needed).
- **Space:** O(1).
