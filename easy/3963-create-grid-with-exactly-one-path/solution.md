# 3963. Create Grid With Exactly One Path

**Difficulty:** Easy · **Tags:** (none listed) · [Problem on LeetCode](https://leetcode.com/problems/create-grid-with-exactly-one-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an `m x n` grid of free (`.`) and blocked (`#`) cells such that exactly one route moving only right or down leads from the top-left corner to the bottom-right corner. Any such grid is accepted.

## Idea

A right/down route has a choice only when it stands on a free cell whose right neighbour and lower neighbour are both free. If we leave just one "L"-shaped corridor open (the whole first row, then the whole last column) and block every other cell, no cell on the corridor offers two choices, so the route is forced.

## Steps

1. Row 0 is all `.`.
2. Every other row is `n - 1` copies of `#` followed by one `.` (the last column).
3. Return the rows.

On the corridor, a cell of row 0 that is not in the last column has its lower neighbour blocked (it is in a later row and not the last column), and the last-column cells have no right neighbour, so every step is forced. One-row and one-column grids fall out of the same rule.

## Complexity

- **Time:** O(m · n) to write the grid.
- **Space:** O(m · n) for the output.
