# 728. Self Dividing Numbers

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/self-dividing-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every number in a range `[left, right]` that is divisible by each of its own digits (numbers containing a 0 digit never qualify).

## Idea

The range is small, so test each number directly: peel off digits with `% 10` and `// 10`, and reject the number as soon as a digit is 0 or does not divide it.

## Steps

1. For each x from left to right:
   - take its digits one by one;
   - if a digit is 0 or `x % digit != 0`, skip x;
   - otherwise add x to the result.

## Complexity

- **Time:** O((right - left) · log10(right))
- **Space:** O(1) besides the output
