# 2544. Alternating Digit Sum

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/alternating-digit-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Give the digits of a positive integer alternating signs, starting with a plus on the most significant digit, and return the resulting sum.

## Idea

Digits are easiest to read from the right (`n % 10`), but the sign is anchored on the left. Read from the right with signs `+, -, +, ...` anyway; at the end, if the leftmost digit received a minus, the whole sum has the wrong orientation, so negate it. The leftmost digit got a minus exactly when the number of digits is even, which shows up as `sign == 1` after the loop.

## Steps

1. Set `total = 0`, `sign = 1`.
2. While `n > 0`: add `sign * (n % 10)` to `total`, flip `sign`, drop the last digit.
3. Return `-total` if `sign == 1` (an even number of digits), else `total`.

## Complexity

- **Time:** O(d), the number of digits.
- **Space:** O(1).
