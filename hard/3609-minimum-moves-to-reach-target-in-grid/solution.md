# 3609. Minimum Moves to Reach Target in Grid

**Difficulty:** Hard · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-in-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a point `(x, y)` one move adds `m = max(x, y)` to either `x` or `y`. Starting at `(sx, sy)`, return the fewest moves that reach `(tx, ty)`, or `-1` if it is impossible. Coordinates go up to `10^9`.

## Idea

Going forward, each point has two successors, so the search tree explodes. Going **backwards**, the previous point is almost always forced. Say `tx > ty` (the other side is symmetric); the last move added to `x`, because a move on `y` cannot leave `y` smaller than `x`. Let `x'` be the old `x`:

- if `x' >= ty` the move doubled `x'`, so `tx = 2x'` (this needs `tx >= 2·ty`, and `tx` even);
- if `x' < ty` the move added `ty`, so `x' = tx - ty` (this needs `tx < 2·ty`).

The two cases do not overlap, so exactly one predecessor exists (or none, when `tx` is odd in the first case). When `tx == ty > 0`, the predecessor is `(0, t)` or `(t, 0)`. Since coordinates never decrease, `(0, t)` is only useful if `sx == 0`, and `(t, 0)` only if `sy == 0`; if neither, it is impossible. (If both start coordinates are 0, the start cannot move at all.)

Stop with `-1` as soon as a coordinate drops below the start. Every step halves a value or subtracts like Euclid's algorithm with quotient 1, so there are O(log max) steps. This mirrors problem 780 (Reaching Points), with a different move rule.

## Steps

1. Loop: if the point equals the start, return the step count; if a coordinate is below the start's, return `-1`.
2. Equal coordinates: zero out the one whose start coordinate is 0, else return `-1`.
3. Otherwise, on the larger coordinate: halve it when it is at least twice the other (return `-1` if odd), else subtract the smaller one.
4. Count the step and repeat.

## Complexity

- **Time:** O(log(max(tx, ty))).
- **Space:** O(1).
