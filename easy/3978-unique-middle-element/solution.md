# 3978. Unique Middle Element

**Difficulty:** Easy · **Tags:** Array, Counting · [Problem on LeetCode](https://leetcode.com/problems/unique-middle-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of odd length has a single centre position. Decide whether the value stored there occurs nowhere else in the array.

## Idea

Read the value at index `n / 2` (integer division) and count how many times it appears. It is unique exactly when the count is one.

## Steps

1. `middle = nums[n / 2]`.
2. Count the entries equal to `middle`.
3. Return whether the count equals 1.

## Complexity

- **Time:** O(n), one pass to count.
- **Space:** O(1).
