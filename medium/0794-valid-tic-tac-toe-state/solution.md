# 794. Valid Tic-Tac-Toe State

**Difficulty:** Medium · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/valid-tic-tac-toe-state/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a 3 x 3 board of `X`, `O` and spaces, decide whether it can appear during a real game in which X moves first, the players alternate, and the game stops as soon as someone completes a line.

## Idea

Instead of replaying games, list the invariants every reachable position satisfies:

1. Counts: X moved first and the players alternate, so `x == o` or `x == o + 1`.
2. If X has a line, X made the last move, so `x == o + 1`.
3. If O has a line, O made the last move, so `x == o`.

These checks are also sufficient. Rules 2 and 3 together rule out both players having a line, since the counts cannot be equal and one apart at the same time. When only one player has lines, those lines share a cell (two disjoint lines would need six marks of one kind, more than a 3 x 3 game allows), so that shared cell can be the final move and no earlier position was already won. An exhaustive search over every board agrees with these three rules.

## Steps

1. Count `x` and `o`; reject unless `o <= x <= o + 1`.
2. Check the 8 lines for a full X line and a full O line.
3. Reject if X wins and `x != o + 1`, or O wins and `x != o`; otherwise accept.

## Complexity

- **Time:** O(1), the board is 3 x 3.
- **Space:** O(1).
