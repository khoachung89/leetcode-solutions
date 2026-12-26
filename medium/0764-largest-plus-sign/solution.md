# 764. Largest Plus Sign

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/largest-plus-sign/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an `n x n` grid of ones with some cells set to zero (the mines), find the largest order `k` of an axis-aligned plus sign of ones: a centre with four arms of length `k - 1`. Return 0 if every cell is a mine.

## Idea

The plus sign centred at a cell has order equal to the shortest of the four runs of consecutive ones that end at that cell, coming from the left, right, top and bottom (each run counts the centre). Each run is a simple running counter along a row or column: it grows by one on a one and resets to zero on a mine. Keep `dp[r][c]` as the minimum of the four counters seen so far: start every cell at `n` and mines at 0, then do the four sweeps (they can share one loop over `i` and `j`). The answer is the maximum of `dp`.

## Steps

1. Fill `dp` with `n`; set mines to 0.
2. For each row `i` sweep left-to-right and right-to-left, and for each column `i` top-to-bottom and bottom-to-top, keeping a run counter and taking `dp = min(dp, counter)`.
3. Return the largest value in `dp`.

## Complexity

- **Time:** O(n^2): four sweeps over the grid.
- **Space:** O(n^2) for `dp`.
