# 3537. Fill a Special Grid

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Matrix · [Problem on LeetCode](https://leetcode.com/problems/fill-a-special-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fill a `2^N x 2^N` grid with the numbers `0 .. 4^N - 1`, each once, so that the grid is "special": every number in the top-right quadrant is smaller than every number in the bottom-right one, those are smaller than the bottom-left ones, and those are smaller than the top-left ones, and each quadrant is itself special (a single cell always is).

## Idea

The rule fixes which block of consecutive numbers each quadrant gets. A quadrant of side `half` holds `half^2` numbers, so with the numbers `start .. start + side^2 - 1` available:

- top-right gets `start ..`, bottom-right the next `half^2`, bottom-left the next, and top-left the last `half^2`.

Each quadrant then repeats the same rule on its own range. This is the classic recursive tiling, like drawing a Z-order curve but in the order TR, BR, BL, TL.

## Steps

1. Allocate a `size x size` grid with `size = 2^N`.
2. `fill(r, c, side, start)`: if `side == 1`, write `start` at `(r, c)`. Otherwise with `half = side / 2` and `block = half^2`, fill the top-right quadrant from `start`, the bottom-right from `start + block`, the bottom-left from `start + 2 * block`, and the top-left from `start + 3 * block`.
3. Call `fill(0, 0, size, 0)` and return the grid.

## Complexity

- **Time:** O(4^N), every cell is written once (the recursion tree has about 4/3 as many calls as cells).
- **Space:** O(4^N) for the output, plus O(N) recursion depth.
