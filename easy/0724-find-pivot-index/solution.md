# 724. Find Pivot Index

**Difficulty:** Easy · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-pivot-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the leftmost position where the sum of the elements to its left equals the sum of the elements to its right (an empty side sums to 0), or -1 if there is none.

## Idea

With the total sum known, the right side at index i is `total - left - nums[i]`. So one running prefix sum is enough: compare it with the right side at each index.

## Steps

1. Compute `total`.
2. Walk the array with `left = 0`; at each index, if `left == total - left - nums[i]`, return i.
3. Otherwise add `nums[i]` to `left`.
4. Return -1.

## Complexity

- **Time:** O(n)
- **Space:** O(1)
