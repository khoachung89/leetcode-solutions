# 258. Add Digits

**Difficulty:** Easy · **Tags:** Math, Simulation, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/add-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep replacing a non-negative integer by the sum of its decimal digits until only one digit is left, and return that digit. The challenge is to do it without loops or recursion.

## Idea

Since `10 ≡ 1 (mod 9)`, every power of ten is also `1` mod 9, so a number and the sum of its digits have the same remainder when divided by 9. Repeating the digit sum therefore never changes the remainder mod 9, and the process stops at a single digit in `1..9` (or `0` for zero). That digit is the remainder mod 9, except that a remainder of `0` shows up as `9`. The formula `1 + (num - 1) % 9` handles both cases at once.

## Steps

1. If `num` is `0`, return `0`.
2. Otherwise return `1 + (num - 1) % 9`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
