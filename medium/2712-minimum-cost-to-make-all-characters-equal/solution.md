# 2712. Minimum Cost to Make All Characters Equal

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A binary string can be changed by inverting a prefix ending at index `i` (cost `i + 1`) or a suffix starting at index `i` (cost `n - i`). Find the cheapest way to make every character the same.

## Idea
Look at the boundaries where two neighbours differ. The string is uniform exactly when no boundary is left. Inverting a prefix or a suffix flips both sides of every boundary inside it, so it changes only the boundary at its own edge. So each boundary must be fixed on its own, and the boundaries do not interfere. The boundary between `i - 1` and `i` is fixed either by inverting `s[:i]` (cost `i`) or `s[i:]` (cost `n - i`); take the cheaper one and add them up.

## Steps
1. `total = 0`.
2. For every `i` from 1 to `n - 1` with `s[i] != s[i - 1]`, add `min(i, n - i)`.
3. Return `total` (it needs 64 bits for long strings).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
