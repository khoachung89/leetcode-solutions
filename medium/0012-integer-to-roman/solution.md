# 12. Integer to Roman

**Difficulty:** Medium · **Tags:** Hash Table, Math, String · [Problem on LeetCode](https://leetcode.com/problems/integer-to-roman/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a whole number between 1 and 3999 as a Roman numeral, using the standard subtractive forms such as `IV` for 4 and `CM` for 900.

## Idea

Roman numerals are written greedily from the largest value down. The awkward subtractive cases become easy if we treat them as symbols of their own: add `CM` (900), `CD` (400), `XC` (90), `XL` (40), `IX` (9) and `IV` (4) to the seven basic symbols. With these 13 "symbols" sorted from largest to smallest, the numeral is simply: take the biggest symbol that still fits, subtract its value, repeat.

## Steps

1. List the 13 values `1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1` with their symbols `M, CM, D, CD, C, XC, L, XL, X, IX, V, IV, I`.
2. For each pair in that order, while `num >= value`, append the symbol and subtract the value.
3. Return the built string.

Example: `1994` → `M` (994 left) → `CM` (94) → `XC` (4) → `IV` (0) = `MCMXCIV`.

## Complexity

- **Time:** O(1). The input is at most 3999, so the output has at most 15 characters and the loop runs over a fixed 13-entry table.
- **Space:** O(1).
