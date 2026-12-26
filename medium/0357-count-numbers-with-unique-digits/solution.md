# 357. Count Numbers with Unique Digits

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/count-numbers-with-unique-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers `x` with `0 <= x < 10^n` whose decimal digits are all different.

## Idea

Generating the numbers (backtracking) works but is unnecessary: count them by length instead.

- Length 0 (the number 0 itself): 1.
- Length 1: digits 1-9, so 9 numbers (0 is already counted).
- Length k >= 2: the first digit has 9 choices (anything but 0), the second has 9 (0 is now allowed, but the first digit is taken), the third 8, and so on. So `f(k) = 9 * 9 * 8 * ... * (11 - k)`.

Each `f(k)` is the previous one times `10 - (k - 1)`, so a running product builds them all in one loop, and the answer is `1 + f(1) + ... + f(n)`. Beyond 10 digits no number can have distinct digits (the product becomes 0), and `n <= 8` here anyway.

## Steps

1. `total = 1` (for 0), `count = 9` (one-digit numbers).
2. For `length` from 1 to `n`: add `count` to `total`, then multiply `count` by `10 - length`.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
