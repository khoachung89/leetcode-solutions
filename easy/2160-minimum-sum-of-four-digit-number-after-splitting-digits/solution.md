# 2160. Minimum Sum of Four Digit Number After Splitting Digits

**Difficulty:** Easy · **Tags:** Math, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Distribute the four digits of a four-digit number between two new numbers (leading zeros allowed, every digit used once) so that the two numbers add up to as little as possible. Return that sum.

## Idea

Giving each number two digits is never worse than a 1/3 split, since a three-digit number puts a digit in the hundreds place. With two two-digit numbers the sum is `10 * (two tens digits) + (two units digits)`. The tens places weigh ten times more, so the two smallest digits go there and the two largest go to the units.

## Steps

1. Sort the four digits: `d0 <= d1 <= d2 <= d3`.
2. Return `10 * (d0 + d1) + d2 + d3`.

## Complexity

- **Time:** O(1), four digits.
- **Space:** O(1).
