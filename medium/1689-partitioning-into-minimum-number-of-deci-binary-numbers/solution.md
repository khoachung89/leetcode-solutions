# 1689. Partitioning Into Minimum Number Of Deci-Binary Numbers

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A deci-binary number uses only the digits 0 and 1. Given a positive decimal number as a string, find the fewest deci-binary numbers whose sum equals it.

## Idea

Look at one digit position. Each deci-binary number puts a 0 or a 1 there, and since every digit of the target is at most 9, no carries ever need to happen. So a position holding digit `d` needs at least `d` summands. The largest digit `m` is therefore a lower bound, and `m` summands always suffice: in summand `t` (for `t = 1..m`) write a 1 in every position whose digit is at least `t`.

## Steps

1. Scan the string and track the largest digit.
2. Stop early if it reaches 9, since nothing can beat that.
3. Return the largest digit.

## Complexity

- **Time:** O(n) for a string of n digits.
- **Space:** O(1).
