# 3038. Maximum Number of Operations With the Same Score I

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation removes the first two elements and scores their sum. Count how many operations can be done in a row while every score equals the first one.

## Idea

There is no choice: the removed pairs are always `(nums[0], nums[1])`, `(nums[2], nums[3])`, ... The first pair fixes the score, so walk the pairs from the left and stop at the first one whose sum differs or when fewer than two elements remain.

## Steps

1. `score = nums[0] + nums[1]`.
2. For `i = 0, 2, 4, ...` while `i + 1 < n` and `nums[i] + nums[i+1] == score`, count one operation.
3. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
