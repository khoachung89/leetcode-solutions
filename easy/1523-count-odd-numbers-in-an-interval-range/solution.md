# 1523. Count Odd Numbers in an Interval Range

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given two non-negative integers `low <= high`, count how many odd integers lie between them, both ends included.

## Idea
Count with a prefix function instead of looping. Among `0, 1, ..., x` there are `(x + 1) // 2` odd numbers (1, 3, 5, ... up to x). The odd numbers in `[low, high]` are those in `[0, high]` minus those in `[0, low - 1]`, which is `(high + 1) // 2 - low // 2`.

## Steps
1. Compute `(high + 1) // 2`, the odd numbers up to `high`.
2. Subtract `low // 2`, the odd numbers up to `low - 1`.
3. Return the difference.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
