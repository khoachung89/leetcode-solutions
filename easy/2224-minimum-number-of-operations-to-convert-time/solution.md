# 2224. Minimum Number of Operations to Convert Time

**Difficulty:** Easy · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two times of day are given as `"HH:MM"`, the second not earlier than the first. One operation moves the clock forward by 1, 5, 15 or 60 minutes. Return the fewest operations that reach the second time.

## Idea

Convert both times to minutes and take the difference. Then it is a coin change with coins 1, 5, 15, 60. Because each coin divides the next larger one, the greedy choice (use as many of the largest coin as possible, then the next) is optimal: replacing any group of smaller coins that adds up to a larger coin with that coin never increases the count.

## Steps

1. `diff` = minutes of `correct` minus minutes of `current`.
2. For each step in 60, 15, 5, 1: add `diff / step` to the answer and keep `diff % step`.
3. Return the answer.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
