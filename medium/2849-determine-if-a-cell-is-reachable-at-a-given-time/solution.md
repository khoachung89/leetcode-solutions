# 2849. Determine if a Cell Is Reachable at a Given Time

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an infinite grid we start at one cell and must take exactly one step per second to any of the 8 neighbouring cells (cells may be revisited). Decide whether we can stand on a target cell after exactly `t` seconds.

## Idea

With diagonal steps, the fewest steps between two cells is the Chebyshev distance `d = max(|dx|, |dy|)`. Any extra seconds can be spent without loss: one spare step can always be absorbed by bending the route (two orthogonal moves replace one diagonal, or a detour through a neighbour). So for `d > 0` the answer is simply `t >= d`.

The single exception is `d = 0`: standing still is not allowed, and after exactly one step we are on a neighbour, never back home. Any other `t` works (`t = 0`, or walk out and back in 2 or 3 steps, and so on).

## Steps

1. Compute `d = max(|fx - sx|, |fy - sy|)`.
2. If `d == 0`, return `t != 1`.
3. Otherwise return `t >= d`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
