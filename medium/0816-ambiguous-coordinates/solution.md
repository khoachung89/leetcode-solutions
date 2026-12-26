# 816. Ambiguous Coordinates

**Difficulty:** Medium · **Tags:** String, Backtracking, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/ambiguous-coordinates/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 2D point was written as `(x, y)` and then every comma, space and decimal point was removed, leaving only the parentheses and digits. List every original form that is possible, given that a number never has superfluous zeros (no leading zeros like `01`, no trailing decimal zeros like `1.0`, no `.5` without the integer part).

## Idea

The two choices are independent: first where the comma goes, then where (if anywhere) each side's decimal point goes. So split the digit string at every position into a left and a right part, list the valid numbers each part can be, and take their cross product.

For a digit string `p`, the valid numbers follow from its first and last digit:

- one digit: just `p` (this is where a lone `0` comes from);
- starts and ends with `0` (length at least 2): nothing is valid, `00` has a leading zero and `0.0` a trailing one;
- starts with `0`: only `0.` followed by the rest;
- ends with `0`: only the integer `p`, since any decimal would end with a zero;
- otherwise: the integer `p` plus a decimal point after each of the first `len - 1` digits.

## Steps

1. Strip the parentheses to get `digits`.
2. For each cut `1 .. len - 1`, compute the valid forms of the left part and of the right part.
3. Add `"(x, y)"` for every pair.

## Complexity

- **Time:** O(n^4) for n digits: n cuts, up to n forms per side so O(n^2) pairs per cut, and O(n) to build each string. This is the size of the output, and n is at most 10.
- **Space:** O(n^4) for the output strings (O(n) extra besides it).
