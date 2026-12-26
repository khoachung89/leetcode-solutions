# 3392. Count Subarrays of Length Three With a Condition

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the windows of three consecutive elements in which the middle element equals twice the sum of the two outer elements.

## Idea

There are only `n - 2` windows and each check is a constant-time comparison. Write the test as `2 * (a + c) == b` to stay in integers (no division, so odd sums and negatives need no care).

## Steps

1. For every `i` from 0 to `n - 3`, test `2 * (nums[i] + nums[i + 2]) == nums[i + 1]`.
2. Count the hits.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
