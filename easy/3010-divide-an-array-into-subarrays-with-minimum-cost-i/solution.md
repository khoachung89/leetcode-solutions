# 3010. Divide an Array Into Subarrays With Minimum Cost I

**Difficulty:** Easy · **Tags:** Array, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into three contiguous non-empty parts. The cost of a part is its first element. Minimise the total cost.

## Idea

The first part always starts at index 0, so `nums[0]` is always paid. The other two parts start at two different indexes `1 ≤ i < j`, and any such pair is a valid cut. So we simply pay the two smallest values among `nums[1..]`.

## Steps

1. Scan `nums[1..]` keeping the smallest and second smallest values.
2. Return `nums[0] + first + second`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
