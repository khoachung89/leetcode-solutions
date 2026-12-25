# 2679. Sum in a Matrix

**Difficulty:** Medium · **Tags:** Array, Sorting, Heap (Priority Queue), Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/sum-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the largest value out of every row, add the biggest of those taken values to a score, and continue until the matrix is empty. Return the final score.

## Idea

In round `c` every row gives up its `c`-th largest value. So after sorting each row in descending order, round `c` simply looks at column `c` of the sorted rows, and the score gains that column's maximum. No real removal is needed.

## Steps

1. Sort a copy of each row in descending order.
2. For each column index `c`, add the maximum of `row[c]` over the rows long enough to have it.
3. Return the sum.

## Complexity

- **Time:** O(m · n log n) for sorting `m` rows of length `n`; the column pass is O(m · n).
- **Space:** O(m · n) for the sorted copies (O(1) extra if the input may be sorted in place).
