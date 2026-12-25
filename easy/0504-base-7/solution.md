# 504. Base 7

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/base-7/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a given integer (possibly negative or zero) as a string in base 7.

## Idea

Any base conversion works the same way: the remainder of division by the base is the last digit, and the quotient holds the remaining digits. Repeating `n % 7`, `n //= 7` produces the digits from least to most significant, so they are reversed at the end.

Handle the sign separately: convert the absolute value and add a leading `-`. Zero is a special case, since the loop would produce no digits at all.

## Steps

1. If `num` is 0, return `"0"`.
2. Let `n = |num|`; while `n > 0`, record `n % 7` and set `n = n / 7` (integer division).
3. Reverse the digits and put `-` in front if `num` was negative.

## Complexity

- **Time:** O(log |num|), one step per base-7 digit.
- **Space:** O(log |num|) for the digits.
