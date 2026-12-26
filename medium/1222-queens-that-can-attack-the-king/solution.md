# 1222. Queens That Can Attack the King

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/queens-that-can-attack-the-king/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an 8×8 board there are several black queens and one white king. List the queens that attack the king directly, meaning they share a row, column or diagonal with it and no other queen stands between them. Any order is accepted.

## Idea

Instead of asking, for each queen, whether something blocks its line to the king, look outward from the king. Along each of the 8 directions only the nearest queen can attack; every queen behind it is blocked. So walk each ray from the king until a queen or the board edge, and record the first queen found.

## Steps

1. Put all queen positions in a set (or an 8×8 boolean grid).
2. For each direction `(dr, dc)` with `dr, dc` in `{-1, 0, 1}`, not both 0, step from the king one cell at a time while on the board.
3. The first occupied cell on the ray is an attacker: record it and stop that ray.
4. Return the recorded positions.

## Complexity

- **Time:** O(q + 8·8): building the set, then at most 7 steps on each of 8 rays.
- **Space:** O(q) for the set.
