# 3484. Design Spreadsheet

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Design, Matrix · [Problem on LeetCode](https://leetcode.com/problems/design-spreadsheet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Implement a small spreadsheet with 26 columns: set a cell, reset it to 0, and evaluate a formula of the form `=X+Y` where each operand is either a cell reference such as `B7` or a non-negative integer.

## Idea

Most cells stay 0, so a hash map from the cell name (like `"A1"`) to its value is enough; a missing key reads as 0. Evaluating a formula means dropping the `=`, splitting at `+`, and turning each operand into a number: a token starting with a letter is a cell lookup, anything else is an integer literal.

## Steps

1. `setCell`: store the value under the cell name.
2. `resetCell`: remove the key.
3. `getValue`: split the formula after `=` at `+`; evaluate each side (cell lookup or integer) and return the sum.

## Complexity

- **Time:** O(1) per operation (formulas are short).
- **Space:** O(number of cells set).
