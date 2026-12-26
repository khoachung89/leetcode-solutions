# 2018. Check if Word Can Be Placed In Crossword

**Difficulty:** Medium · **Tags:** Array, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A crossword grid has empty cells (`' '`), blocked cells (`'#'`) and cells that already hold a letter. Decide whether a word can be written into it horizontally or vertically, in either reading direction, so that it fills a whole run of open cells: the run must be bounded by `'#'` or the grid edge on both ends, and every pre-filled letter in it must agree with the word.

## Idea

The boundary rule means a word can only go into a *maximal* run of non-`'#'` cells, and the run must have exactly the word's length. So instead of trying every start cell and direction, split each row and each column at the `'#'` cells. Every piece is a candidate slot.

Writing the word right-to-left (or bottom-to-top) into a slot is the same as writing the reversed word left-to-right (top-to-bottom). So four directions shrink to two scans (rows and columns) and two words (`word` and its reverse).

## Steps

1. Collect every row as a string, and every column as a string.
2. Split each string on `'#'`.
3. For each piece whose length equals `len(word)`, check it against `word` and against `reversed(word)`: each cell must be `' '` or equal to the letter at that position.
4. Return true on the first match; false if none matches.

## Complexity

- **Time:** O(m * n): every cell appears in one row and one column, and each is compared at most twice.
- **Space:** O(m * n) for the row and column strings.
