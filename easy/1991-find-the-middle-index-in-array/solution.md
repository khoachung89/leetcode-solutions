# 1991. Find the Middle Index in Array

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-middle-index-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest index whose left-side sum equals its right-side sum (the element itself belongs to neither side; an empty side sums to 0). Return `-1` if there is none.

## Idea

With the total sum known, the right-side sum at index `i` is `total - left - nums[i]`, where `left` is the running sum of the elements before `i`. One left-to-right pass checks every index in O(1) and naturally finds the leftmost one first.

## Steps

1. `total = sum(nums)`, `left = 0`.
2. For each index `i`: if `left == total - left - nums[i]`, return `i`; then `left += nums[i]`.
3. Return `-1`.

## Complexity

- **Time:** O(n), two passes (sum and scan).
- **Space:** O(1).
