# 1945. Sum of Digits of String After Convert

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every letter by its alphabet position (a = 1 ... z = 26) and glue the numbers into one long string of digits. Then, `k` times, replace the current number by the sum of its digits, and return the result.

## Idea

The glued string can be hundreds of digits long, far beyond any integer type, but we never need it as a number: the first digit-sum only needs the digits of each letter's position. A position `v` (1..26) contributes `v / 10 + v % 10`. After that first sum the value is small (at most 100 letters times 10), so the remaining `k - 1` steps are plain integer digit sums.

## Steps

1. `total = sum over letters of (v / 10 + v % 10)`, where `v` is the letter's position. This is the first transform.
2. Repeat `k - 1` times: replace `total` by the sum of its decimal digits.
3. Return `total`.

## Complexity

- **Time:** O(n + k · log total), effectively O(n).
- **Space:** O(1).
