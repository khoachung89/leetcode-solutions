# 3661. Maximum Walls Destroyed by Robots

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-walls-destroyed-by-robots/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Robots stand at distinct positions, each with a range. Every robot fires once, either left or right; the shot destroys all walls within its range but stops at the next robot. Choose directions to destroy as many distinct walls as possible.

## Idea

Sort the robots. A wall standing on a robot is always destroyed, so count those separately. Every other wall lies in a *gap* between two neighbouring robots (or beyond the outer robots). The walls in the gap between robots `i-1` and `i` can only be hit by `i-1` firing right (a prefix of the gap) or `i` firing left (a suffix of the gap). So the gap's contribution depends only on those two robots' directions, and a DP over the sorted robots with the state "direction of the current robot" works.

For each robot compute its clipped left range `[max(p - d, prev + 1), p - 1]` and right range `[p + 1, min(p + d, next - 1)]`. Counting walls in a range is two binary searches over the sorted walls. When `i-1` fires right and `i` fires left, the gap counts the union of both ranges (add both, subtract the overlap).

`L` / `R` = best total over the gaps left of robot `i` when it fires left / right:
- `L_i = max(L_{i-1} + cnt(left_i), R_{i-1} + cnt(right_{i-1} ∪ left_i))`
- `R_i = max(L_{i-1}, R_{i-1} + cnt(right_{i-1}))`

## Steps

1. Sort robots by position (keeping their distances) and sort walls.
2. Count walls on robot positions.
3. Build each robot's clipped left and right ranges.
4. Start with `L = cnt(left_0)`, `R = 0`; apply the recurrences for `i = 1..n-1`.
5. Return `max(L, R + cnt(right_{n-1}))` plus the walls on robots.

## Complexity

- **Time:** O((n + w) log(n + w)) for sorting and binary searches.
- **Space:** O(n + w).
