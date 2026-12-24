# 3197. Find the Minimum Area to Cover All Ones II

**Difficulty:** Hard · **Tags:** Array, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 grid (at most 30 x 30, with at least three ones) must have all its ones covered by exactly three axis-aligned rectangles of positive area that do not overlap. Minimise the sum of the three areas.

## Idea

Three non-overlapping rectangles can always be separated by straight cuts: one cut across the whole grid splits off one rectangle's region, and a second cut splits the remaining part. That leaves exactly six layouts:

- three horizontal strips, or three vertical strips;
- a full-width strip on top (or bottom) with the other part cut vertically in two;
- a full-height strip on the left (or right) with the other part cut horizontally in two.

Once the three regions are fixed, the best rectangle inside each region is the bounding box of its ones (problem 3195). So enumerate every cut position for every layout and add up three bounding-box areas.

A region with no ones contributes 0. That never produces a wrong answer: if two rectangles cover all the ones, one of them covers at least two ones, and cutting it between two of them gives two smaller bounding boxes whose areas sum to at most the original, so a valid three-rectangle cover of the same or smaller cost exists.

## Steps

1. `area(r0, r1, c0, c1)` = bounding-box area of the ones in that sub-grid, or 0.
2. Try all `(i, j)` for three horizontal strips and three vertical strips.
3. Try all `(i, j)` (row cut `i`, column cut `j`) for the four "one whole side, other side split" layouts.
4. Return the smallest sum.

## Complexity

- **Time:** O((n² + m² + n·m) · n·m), about 10^7 cell checks at 30 x 30 (memoised in Python).
- **Space:** O(1) besides the memo.
