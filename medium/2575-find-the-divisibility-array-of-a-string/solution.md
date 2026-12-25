# 2575. Find the Divisibility Array of a String

**Difficulty:** Medium · **Tags:** Array, Math, String · [Problem on LeetCode](https://leetcode.com/problems/find-the-divisibility-array-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A string of digits is read left to right. For each prefix, say whether the number it spells is a multiple of `m` (1) or not (0).

## Idea
The prefixes can be far too long to hold as numbers, but divisibility only needs the remainder. Appending a digit `d` turns the number `x` into `10x + d`, so its remainder becomes `(10 * r + d) mod m`, where `r` is the previous remainder. Since `r < m <= 10^9`, `10 * r + d` needs 64-bit arithmetic in C# (it fits exactly in a JavaScript number).

## Steps
1. `r = 0`.
2. For each digit `d`: `r = (10 * r + d) mod m`; record 1 if `r == 0`, else 0.
3. Return the list.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the output.
