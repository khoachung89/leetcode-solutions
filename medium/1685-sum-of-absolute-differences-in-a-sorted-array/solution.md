# 1685. Sum of Absolute Differences in a Sorted Array

**Difficulty:** Medium · **Tags:** Array, Math, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each position of a non-decreasing array, return the sum of the absolute differences between that element and every other element.

## Idea

Because the array is sorted, the absolute values disappear: everything to the left of `i` is `<= nums[i]` and everything to the right is `>= nums[i]`. So the answer at `i` is

`nums[i] * i - (sum of the left part) + (sum of the right part) - nums[i] * (n - 1 - i)`,

and both partial sums come from a running prefix sum and the total.

## Steps

1. Compute `total = sum(nums)`, start `left = 0`.
2. For each `i`: `right = total - left - nums[i]`, then apply the formula above.
3. Add `nums[i]` to `left` and continue.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
