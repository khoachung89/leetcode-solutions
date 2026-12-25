# 4034. Minimum Bishop Moves to Reach Target

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
On an empty 8 x 8 board, find the fewest bishop moves from one square to another, or `-1` if it is impossible.

## Idea
A diagonal move keeps `row + col` parity, so a bishop stays on its square colour: different colours mean `-1`. If the two squares share a diagonal (`r - c` or `r + c` equal) one move suffices. Otherwise two moves always work on a full 8 x 8 board: one of the two crossing points of their diagonals lies on the board (checked exhaustively against a BFS).

## Steps
1. If `(sr + sc)` and `(tr + tc)` differ in parity, return `-1`.
2. If `sr - sc == tr - tc` or `sr + sc == tr + tc`, return `1`.
3. Otherwise return `2`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
