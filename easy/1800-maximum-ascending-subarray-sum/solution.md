# 1800. Maximum Ascending Subarray Sum

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/maximum-ascending-subarray-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all contiguous pieces of an array of positive integers whose values strictly increase from left to right, return the largest sum.

## Idea

The strictly increasing runs split the array into maximal blocks, and since all values are positive, the best piece is always a whole run. Walk once, keeping the sum of the current run: extend it while the next value is larger, start over at the value otherwise.

## Steps

1. `cur = best = nums[0]`.
2. For each later index `i`: if `nums[i] > nums[i - 1]` add it to `cur`, else set `cur = nums[i]`.
3. Update `best = max(best, cur)`; return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
