# 2119. A Number After a Double Reversal

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/a-number-after-a-double-reversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse the decimal digits of a non-negative integer (leading zeros of the result disappear), then reverse again. Tell whether we get back the number we started with.

## Idea

Reversing moves trailing zeros to the front, where they vanish; every other digit survives and the second reversal restores the order. So the number comes back unchanged exactly when it has no trailing zero, with `0` as the one special case (it is a single digit and reverses to itself).

## Steps

1. Return `true` if `num == 0` or `num % 10 != 0`, else `false`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
