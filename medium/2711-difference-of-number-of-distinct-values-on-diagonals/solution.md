# 2711. Difference of Number of Distinct Values on Diagonals

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For each cell of a matrix, count the distinct values on its top-left to bottom-right diagonal strictly before the cell, and strictly after it. Return a matrix holding the absolute difference of the two counts.

## Idea
Cells on one diagonal only ever look at their own diagonal, so treat each diagonal as a separate list. Walking the list forwards with a growing set gives, at each cell, the distinct count of everything before it. Walking it backwards with a fresh set gives the count of everything after it. Two passes per diagonal visit every cell twice, so the total work is linear in the matrix size.

## Steps
1. List the diagonal starts: every cell of the top row and of the left column (below the corner).
2. For each start, collect the cells of its diagonal.
3. Forward pass: store the set size in `answer`, then add the cell's value.
4. Backward pass with an empty set: replace `answer` by `|answer - set size|`, then add the value.

## Complexity
- **Time:** O(m · n).
- **Space:** O(min(m, n)) for one diagonal's cells and set, besides the output.
