# 2799. Count Complete Subarrays in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/count-complete-subarrays-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a contiguous subarray complete when it contains every distinct value that appears anywhere in the array. Count the complete subarrays.

## Idea

Completeness is monotone: if `nums[i..r]` is complete, so is every subarray that extends it to the left, `nums[i'..r]` with `i' < i`. So for each right end `r` the valid starts form a prefix `0..left-1`, and that prefix only grows as `r` moves right. A sliding window finds `left`: add `nums[r]`, then, while the window `[left, r]` still holds all `total` distinct values, drop `nums[left]` and move `left` on. When the loop stops, the starts `0..left-1` are exactly the ones that give a complete subarray ending at `r`, so add `left` to the answer.

## Steps

1. `total` = number of distinct values in `nums`.
2. Keep counts for the window and `have` = number of distinct values inside it.
3. For each `r`: add `nums[r]`; while `have == total`, remove `nums[left]` and increment `left`; add `left` to the result.
4. Return the result.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(n) for the counts.
