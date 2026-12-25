# 73. Set Matrix Zeroes

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/set-matrix-zeroes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Wherever the matrix holds a 0, the whole row and the whole column of that cell must become 0. Do it in place; the follow-up asks for constant extra space.

## Idea

Zeroing rows and columns while still scanning is wrong: the new zeros look like original ones and spread further. So we first need to *record* which rows and columns to clear, then clear them.

The simple record is two sets (or boolean arrays) of rows and columns, O(m + n) space. To get O(1), store the record inside the matrix: row 0 holds a flag per column and column 0 holds a flag per row. A 0 at `(i, j)` writes `matrix[i][0] = 0` and `matrix[0][j] = 0`. Those cells are going to be zeroed anyway, so overwriting them loses nothing.

The catch is that row 0 and column 0 are also part of the data. Before using them as markers, remember in two booleans whether they themselves contained a 0, and clear them last, after the inner cells have read their flags.

```
1 1 1        1 0 1        1 0 1
1 0 1   ->   0 0 1   ->   0 0 0     (marks in row 0 / column 0, then apply)
1 1 1        1 1 1        1 0 1
```

## Steps

1. `firstRowZero` = row 0 has a 0; `firstColZero` = column 0 has a 0.
2. For every inner cell `(i, j)` with `i, j >= 1` holding 0, set `matrix[i][0]` and `matrix[0][j]` to 0.
3. For every inner cell, if `matrix[i][0] == 0` or `matrix[0][j] == 0`, set it to 0.
4. If `firstRowZero`, clear row 0. If `firstColZero`, clear column 0.

Step 4 must come last; clearing row 0 or column 0 earlier would wipe out the flags (or create false ones).

## Complexity

- **Time:** O(m · n).
- **Space:** O(1) extra.
