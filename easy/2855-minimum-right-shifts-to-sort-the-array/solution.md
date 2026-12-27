# 2855. Minimum Right Shifts to Sort the Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-right-shifts-to-sort-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds distinct positive numbers. One right shift moves every element one step to the right and the last one to the front. Return how many shifts make the array increasing, or `-1` if no number of shifts does.

## Idea

Right shifts only rotate the array, so the answer exists exactly when the array is a rotation of its sorted order. A rotated increasing array has at most one place where a value is larger than its right neighbour (a "descent"), and, when there is one, the last element must still be smaller than the first so the tail can be glued in front of the head.

If the descent sits between `i` and `i + 1`, the tail `nums[i+1..n-1]` has `n - 1 - i` elements, and that many right shifts bring it to the front.

## Steps

1. Scan adjacent pairs and record the index `drop` of a descent; a second descent means `-1`.
2. No descent: the array is already sorted, return `0`.
3. If `nums[n-1] > nums[0]`, the rotation would not be sorted: return `-1`.
4. Otherwise return `n - 1 - drop`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
