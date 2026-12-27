# 2520. Count the Digits That Divide a Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/count-the-digits-that-divide-a-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a positive number with no zero digits, count how many of its digits (counting repeats) divide the number evenly.

## Idea

Read the digits one by one from the right with `x % 10` and `x / 10`, keeping the original number aside, and test `num % digit == 0`. No digit is zero, so the division is always safe.

## Steps

1. Copy `num` into `x`.
2. While `x > 0`: take `d = x % 10`, add one if `num % d == 0`, then `x /= 10`.
3. Return the count.

## Complexity

- **Time:** O(number of digits).
- **Space:** O(1).
