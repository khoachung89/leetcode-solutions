# 53. Maximum Subarray

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all non-empty runs of consecutive elements in an integer array, find the largest possible sum.

## Idea

Let `current` be the best sum of a run that **ends exactly at** index `i`. Such a run either is just `nums[i]`, or is the best run ending at `i - 1` with `nums[i]` added. So:

`current(i) = max(nums[i], current(i - 1) + nums[i])`

In words: if the run carried in from the left has a negative sum, it can only hurt, so drop it and start again at `nums[i]`. The answer is the largest `current` seen anywhere. This is Kadane's algorithm, a dynamic program that keeps only the previous value.

A divide-and-conquer version also exists (best run in the left half, in the right half, or crossing the middle), but it is O(n log n) and longer to write.

## Steps

1. Set `best = current = nums[0]`.
2. For each later element `x`: `current = max(x, current + x)`, then `best = max(best, current)`.
3. Return `best`.

Starting from `nums[0]` instead of 0 keeps the answer correct when every number is negative (the answer is then the largest single element).

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
