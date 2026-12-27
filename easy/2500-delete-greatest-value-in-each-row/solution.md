# 2500. Delete Greatest Value in Each Row

**Difficulty:** Easy · **Tags:** Array, Sorting, Heap (Priority Queue), Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/delete-greatest-value-in-each-row/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly remove the largest number from every row of a grid, adding the biggest of the removed numbers to a score, until the grid is empty. Return the score.

## Idea

Sorting each row ascending lines up the removals: round `t` (counting from the right) takes column `t` of every sorted row. So the score is the sum, over columns of the sorted grid, of the column maximum.

## Steps

1. Sort every row ascending.
2. For each column index, take the maximum over all rows.
3. Add those maxima and return the sum.

## Complexity

- **Time:** O(m · n log n) for the sorts.
- **Space:** O(m · n) for the sorted copy (or O(1) extra if rows are sorted in place).
