# 120. Triangle

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A triangle of numbers has one entry in its first row, two in the second, and so on. Walk from the top to the bottom row, each step moving to one of the two entries directly below (same index or index + 1), and return the smallest possible sum of the visited entries.

## Idea

Greedily stepping to the smaller child fails: a small number now can lead into a region of large numbers. There are 2^(n-1) paths, so trying them all is too slow, but they share a lot: the best way down from a given cell does not depend on how we reached that cell.

Define `best(i, j)` as the cheapest sum from cell `(i, j)` to the bottom. Then

`best(i, j) = triangle[i][j] + min(best(i+1, j), best(i+1, j+1))`,

and on the bottom row `best` is just the cell value. Computing from the bottom up has two advantages over top-down:

- the answer ends up in a single cell, `best(0, 0)`, so no final scan over the bottom row is needed;
- one array of length n is enough. When filling row `i` left to right, `best[j]` is overwritten only after both `best[j]` and `best[j+1]` from the row below have been read, and `best[j+1]` is still the lower row's value at that moment.

## Steps

1. Copy the last row into `best`.
2. For each row `i` from the second-to-last up to the first, and each `j` in that row, set `best[j] = triangle[i][j] + min(best[j], best[j+1])`.
3. Return `best[0]`.

## Complexity

- **Time:** O(n²), one step per cell, where n is the number of rows.
- **Space:** O(n) for `best`; the input is not modified.
