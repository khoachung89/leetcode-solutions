# 3464. Maximize the Distance Between Points on a Square

**Difficulty:** Hard · **Tags:** Array, Math, Binary Search, Geometry, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points lie on the boundary of a square of side `side` (corners at the origin and `(side, side)`). Choose `k` of them (`k >= 4`) so that the smallest Manhattan distance between two chosen points is as large as possible, and return that value.

## Idea

Unfold the boundary into a circle of length `4 · side`: each point gets a position along the perimeter. With `k >= 4` points the best minimum distance is at most `side` (the `k` gaps around the circle add up to `4 · side`). For distances up to `side`, two boundary points are at Manhattan distance at least `d` exactly when their shorter perimeter distance is at least `d`: on the same or adjacent sides the two distances are equal, and on opposite sides both are at least `side`. So the task becomes: choose `k` positions on a circle whose consecutive gaps are all at least `d`.

That check is monotone in `d`, so binary search the answer. For a fixed `d`, precompute with two pointers `nxt[i]`, the first point at least `d` beyond point `i`. From each start, jump `k - 1` times and test the wrap-around gap back to the start. If the jumps run off the end, every later start would also run off (its picks are never further left), so we can stop.

## Steps

1. Map `(x, y)` to a perimeter position: left side `y`, top `side + x`, right `3·side - y`, bottom `4·side - x`; sort.
2. Binary search `d` in `[1, side]`.
3. Check `d`: build `nxt` with two pointers; for each start jump `k - 1` times; succeed if `pos[start] + 4·side - pos[last] >= d`; fail early when a jump reaches the end.

## Complexity

- **Time:** O(n · k · log side).
- **Space:** O(n).

Perimeter positions reach `4 · 10^9`, so C# uses `long`.
