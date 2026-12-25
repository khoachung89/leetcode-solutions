# 171. Excel Sheet Column Number

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/excel-sheet-column-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a spreadsheet column label made of capital letters, return its 1-based column index. This is the reverse of problem 168.

## Idea

Read the label as a number in base 26 whose digits are `A = 1` up to `Z = 26`. Going left to right, each new letter shifts the value so far one place to the left (multiply by 26) and adds the new digit. That is Horner's rule, the same loop used to parse a decimal string.

## Steps

1. `result = 0`.
2. For each letter `c`: `result = result * 26 + (c - 'A' + 1)`.
3. Return `result`.

Since digits run from 1 to 26, no letter ever means zero, so there is no special case.

## Complexity

- **Time:** O(L) for a label of length L.
- **Space:** O(1).
