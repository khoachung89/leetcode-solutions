# 2194. Cells in a Range on an Excel Sheet

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A range like `"B2:D5"` names a rectangle of spreadsheet cells (single-letter column, single-digit row). List every cell in it as a string, going column by column and, within a column, from the top row down.

## Idea

The input always has the fixed shape `<col><row>:<col><row>`, so the two corners are just characters 0, 1, 3 and 4. Letters and digits are consecutive in the character table, so loop over character codes directly: the column in the outer loop, the row in the inner loop, which produces exactly the required order.

## Steps

1. Read the start column `s[0]`, start row `s[1]`, end column `s[3]`, end row `s[4]`.
2. For each column character from start to end, and each row character from start to end, append column + row.
3. Return the list.

## Complexity

- **Time:** O(C · R), one step per output cell (at most 26 · 9).
- **Space:** O(1) besides the output.
