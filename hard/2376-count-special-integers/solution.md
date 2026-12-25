# 2376. Count Special Integers

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-special-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many integers from 1 up to `n` are written with no digit appearing twice.

## Idea

This is digit counting. Split the numbers into those that are shorter than `n` and those with the same number of digits. Shorter numbers are free: a length-`len` number with distinct digits has 9 choices for its first digit (no leading zero) and then `9 * 8 * ...` for the rest. For numbers as long as `n`, walk `n`'s digits from the left. At position `i`, any smaller unused digit `x` placed there makes the number already smaller than `n`, so the remaining `L - i - 1` positions can be any arrangement of the unused digits: `P(10 - (i + 1), L - i - 1)`. Then fix `n`'s own digit and move on; if that digit was already used, nothing with this prefix can be special, so stop.

## Steps

1. Let `L` be the number of digits of `n` and `P(a, t) = a * (a - 1) * ... ` (t factors).
2. Add `9 * P(9, len - 1)` for every `len` from 1 to `L - 1`.
3. Keep a `used` set. For each position `i` with digit `d`: for every unused `x` below `d` (starting at 1 when `i = 0`), add `P(10 - (i + 1), L - i - 1)`.
4. If `d` is already used, return the total. Otherwise mark `d` used.
5. If the loop finishes, `n` itself is special: add 1.

## Complexity

- **Time:** O(L * 10 * L), with `L <= 10` digits.
- **Space:** O(L).
