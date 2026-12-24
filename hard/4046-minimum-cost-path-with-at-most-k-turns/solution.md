# 4046. Minimum Cost Path With At Most K Turns

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Walk from the top-left to the bottom-right cell of a grid, moving in four directions and paying each visited cell's value (again on revisits). Changing direction between two moves is a turn; at most `k` turns are allowed. Return the cheapest cost, or `-1`.

## Idea
A path with `t` turns is `t + 1` straight segments. Process the turn budget in layers. `arrive[d][c]` is the cheapest cost to stand on `c` with the last move in direction `d` using the turns allowed so far. A layer adds one segment: first compute `ready[d][c]`, the cheapest way to leave `c` in direction `d` after a turn (minimum of `arrive[e][c]` over `e != d`), then sweep every row or column in direction `d`, carrying a running minimum: the cost to move straight into the next cell is the best of "already moving in `d`" and "just turned to `d`", plus that cell's value. Layer 0 starts from the corner in all four directions with no turn. Since values are non-negative and each segment goes straight, one sweep per direction per layer is enough, no priority queue needed.

## Steps
1. Initialise `arrive` to infinity and `ready[d][start] = grid[0][0]` for all `d`.
2. For layers `0..k`: (from layer 1 on) rebuild `ready` from `arrive`; then for each direction sweep the lines and relax `arrive[d]`.
3. The answer is the minimum of `arrive[d][target]`, or `grid[0][0]` for a 1 x 1 grid, or `-1` if unreachable.

## Complexity
- **Time:** O(k · m · n).
- **Space:** O(m · n).
