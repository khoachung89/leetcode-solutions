# 3208. Alternating Groups II

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/alternating-groups-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Tiles colored 0 or 1 stand in a circle. Count the starting positions of `k` consecutive tiles (wrapping around) in which every two neighbours have different colors.

## Idea
A window is alternating exactly when the alternating run that ends at its last tile is at least `k` long. Walk the circle as if it were unrolled to length `n + k - 1` (index `i % n`), keeping the length of the current alternating run: grow it when the color changes, reset to 1 when it repeats. Every window end from `k - 1` to `n + k - 2` corresponds to one starting tile `0..n-1`, so each start is counted once.

## Steps
1. `run = 1`, `count = 0`.
2. For `i` from 1 to `n + k - 2`: if `colors[i % n] != colors[(i - 1) % n]`, `run += 1`, else `run = 1`.
3. If `i >= k - 1` and `run >= k`, add one to `count`.
4. Return `count`.

## Complexity
- **Time:** O(n + k).
- **Space:** O(1).
