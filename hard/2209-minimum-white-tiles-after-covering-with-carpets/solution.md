# 2209. Minimum White Tiles After Covering With Carpets

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of tiles is given as a binary string (`'1'` = white). You may lay up to `numCarpets` carpets, each covering `carpetLen` consecutive tiles (they may overlap). Minimise the number of white tiles left visible.

## Idea

Greedy choices (cover the densest window first) fail because carpets interact. Look instead at the **last tile** of a prefix. With `dp[j][i]` = fewest visible white tiles among the first `i` tiles using at most `j` carpets, tile `i - 1` is either:

- **not covered**: `dp[j][i - 1] + (floor[i - 1] == '1')`;
- **covered by a carpet that ends exactly there**: the carpet hides tiles `i - carpetLen .. i - 1`, so the rest is `dp[j - 1][max(0, i - carpetLen)]`. A carpet that covers tile `i - 1` but sticks out further right can always be shifted left without harm, so "ends there" is enough.

`dp[0][i]` is the count of white tiles in the prefix. Only row `j - 1` is needed for row `j`, so two arrays suffice. If the carpets can cover the whole floor, the answer is 0 at once.

## Steps

1. If `numCarpets * carpetLen >= n`, return 0.
2. `prev[i]` = number of `'1'` in the first `i` tiles.
3. Repeat `numCarpets` times: `cur[0] = 0`; for `i = 1..n`, `cur[i] = min(cur[i-1] + white(i-1), prev[max(0, i - carpetLen)])`; then `prev = cur`.
4. Return `prev[n]`.

## Complexity

- **Time:** O(n * numCarpets).
- **Space:** O(n).
