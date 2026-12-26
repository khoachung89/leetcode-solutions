# 3774. Absolute Difference Between Maximum and Minimum K Elements

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the absolute difference between the sum of the `k` largest elements and the sum of the `k` smallest elements.

## Idea

Sort the array; the `k` smallest are at the front and the `k` largest at the back. Sum both ends and take the absolute difference.

## Steps

1. Sort a copy of the array.
2. Sum the first `k` and the last `k` elements.
3. Return the absolute difference.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
