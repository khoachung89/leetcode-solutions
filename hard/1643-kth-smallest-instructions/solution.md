# 1643. Kth Smallest Instructions

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-instructions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A walk from the top-left corner to a target cell uses only right moves (`H`) and down moves (`V`). Among all such move strings, sorted alphabetically, return the k-th one (1-based).

## Idea
Every path is a string with exactly `h` H's and `v` V's, so there are `C(h + v, v)` of them. Since `H < V`, all strings that start with `H` come before all strings that start with `V`. The number of strings starting with `H` is `C(h - 1 + v, v)`. If `k` is at most that count, the first letter is `H`; otherwise it is `V` and we skip those strings by subtracting the count from `k`. Repeat for each position.

## Steps
1. Let `v = destination[0]`, `h = destination[1]`.
2. While letters remain:
   - If `h == 0`, the rest are all `V`.
   - Otherwise compute `c = C(h - 1 + v, v)`.
   - If `k <= c`, write `H` and decrement `h`; else set `k -= c`, write `V` and decrement `v`.
3. Return the built string.

Binomials come from a small Pascal triangle (at most 30 rows); the largest value, `C(30, 15)`, fits in a 32-bit integer.

## Complexity
- **Time:** O((h + v)^2) to build the triangle, O(h + v) to build the answer.
- **Space:** O((h + v)^2) for the triangle.
