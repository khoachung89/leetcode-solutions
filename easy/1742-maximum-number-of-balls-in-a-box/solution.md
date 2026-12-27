# 1742. Maximum Number of Balls in a Box

**Difficulty:** Easy · **Tags:** Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-balls-in-a-box/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every ball numbered from `lowLimit` to `highLimit` goes into the box whose number is the sum of the ball's digits. Return how many balls the fullest box holds.

## Idea

The box number is small: a number below 100000 has a digit sum of at most 45. So a plain array of 46 counters is enough; no hash map is needed. Compute each ball's digit sum, bump that counter, and take the maximum.

## Steps

1. Make an array `boxes` of 46 zeros.
2. For each `x` from `lowLimit` to `highLimit`, add up its digits with `% 10` and `/ 10`, then increment `boxes[sum]`.
3. Return the largest counter.

## Complexity

- **Time:** O(N * d), where `N = highLimit - lowLimit + 1` and `d` is the number of digits (at most 6).
- **Space:** O(1), a fixed array of 46 counters.
