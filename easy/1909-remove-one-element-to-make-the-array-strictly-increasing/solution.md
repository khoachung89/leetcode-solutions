# 1909. Remove One Element to Make the Array Strictly Increasing

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether deleting exactly one element of an array can leave it strictly increasing. (An array that is already strictly increasing counts, since removing its last element keeps it so.)

## Idea

Scan left to right and look for a "drop": `nums[i] <= nums[i-1]`. A second drop means the answer is false. At the first drop we must remove either `nums[i-1]` or `nums[i]`. Removing `nums[i-1]` is the better choice whenever `nums[i]` still exceeds `nums[i-2]` (or there is no `nums[i-2]`), because it leaves the smaller value as the last kept element and gives later elements the most room. Otherwise we have to remove `nums[i]` and keep `nums[i-1]` as the last value.

## Steps

1. Keep `prev`, the last kept value, and a flag `removed`.
2. For each `i >= 1`: if `nums[i] > prev`, set `prev = nums[i]`.
3. Otherwise, if `removed` is already set, return false; else set it, and if `i == 1` or `nums[i] > nums[i-2]`, set `prev = nums[i]` (remove `nums[i-1]`); else leave `prev` (remove `nums[i]`).
4. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(1); the input is not changed.
