# 2789. Largest Element in an Array after Merge Operations

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may repeatedly take two neighbours where the left one is not larger than the right one, and replace the pair with their sum (placed where the right one was). Find the largest value that can end up in the array.

## Idea

A merge only ever makes the right element bigger, and a bigger right element can only accept more from its left. So work from the right end: keep a running block `cur` that starts with the last value. The next value to the left is absorbed whenever it is `<= cur`, because merging it can only help the block grow. If it is larger, the block can never swallow it, so that value starts a new block. The answer is the largest block seen. Going left to right would not work: absorbing early could block a later, more profitable merge, while from the right every absorption is free.

## Steps

1. `cur = best = nums[n-1]`.
2. For `i` from `n-2` down to 0: if `nums[i] <= cur` then `cur += nums[i]`, otherwise `cur = nums[i]`; update `best`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1). Sums reach about 10^11, so C# uses `long`.
