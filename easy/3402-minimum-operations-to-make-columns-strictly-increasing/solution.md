# 3402. Minimum Operations to Make Columns Strictly Increasing

**Difficulty:** Easy · **Tags:** Array, Greedy, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds 1 to a single cell. Find the fewest operations after which every column reads strictly increasing from top to bottom.

## Idea

Columns are independent, and values can only go up. Walking down a column, the top cell never needs to change, and each later cell must end at least one above the final value of the cell over it. Raising it to exactly `max(own value, previous + 1)` is both necessary and the cheapest choice, and keeping it as small as possible also keeps the demand on the cells further down as small as possible.

## Steps

1. For each column, set `prev` to its top value.
2. For every cell below, `need = max(cell, prev + 1)`; add `need - cell` to the answer and set `prev = need`.
3. Return the total.

## Complexity

- **Time:** O(m · n), each cell is visited once.
- **Space:** O(1).
