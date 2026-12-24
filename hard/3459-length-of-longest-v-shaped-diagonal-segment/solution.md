# 3459. Length of Longest V-Shaped Diagonal Segment

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization, Matrix · [Problem on LeetCode](https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid of 0, 1 and 2, a segment starts at a `1` and then reads `2, 0, 2, 0, ...` while moving along one diagonal direction, with at most one 90-degree clockwise turn onto another diagonal. Return the length of the longest such segment (0 if there is no `1`).

## Idea

After the starting `1`, every cell's required successor is fixed: from `2` the next must be `0`, from `0` it must be `2` (that is, `2 - v`). So the length of a tail depends only on the cell, the direction and whether the turn is still available. Two layers of DP, one per direction, capture this:

- `straight[d][i][j]`: length of the alternating run from `(i, j)` going straight in direction `d`.
- `bent[d][i][j]`: same, but one clockwise turn may still happen: `1 + max(bent[d][next in d], straight[d+1][next in d+1])`, using a neighbour only when it holds `2 - v`.

Each layer is filled in an order where the neighbour in direction `d` is computed first (rows and columns reversed when the direction points down or right). Finally every `1` tries each direction whose neighbour is `2`: `1 + bent[d][neighbour]`. Turning right at the `1` itself is the same as starting in the other direction, so it is already covered.

## Steps

1. Directions in clockwise order: `(1,1)`, `(1,-1)`, `(-1,-1)`, `(-1,1)`.
2. Fill `straight` for all four directions.
3. Fill `bent` for all four directions using `straight[(d+1) % 4]`.
4. For each cell with `1`: answer is at least 1; for each `d`, if the neighbour is `2`, try `1 + bent[d][neighbour]`.

## Complexity

- **Time:** O(n · m) (eight passes over the grid).
- **Space:** O(n · m).
