# 3225. Maximum Score From Grid Operations

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-from-grid-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an `n x n` grid of non-negative numbers, you may paint each column black from the top down to any depth. A white cell scores its value when the cell directly left or right of it is black. Maximise the total score.

## Idea

Describe a colouring by the black height `h[j]` of each column (0..n). A white cell `(r, j)` scores exactly when `r >= h[j]` and `r < max(h[j-1], h[j+1])`, so column `j` earns the sum of its rows from `h[j]` up to `max(h[j-1], h[j+1]) - 1`, which depends on three consecutive heights.

DP over columns with state `(h[j-1], h[j])`: when the next height `b` is chosen, column `j` is closed and earns `score(a, max(p, b))`. Done naively that is O(n) per transition and O(n^4) overall. The `max` splits nicely:

- `p <= b`: the gain is `score(a, b)`, independent of `p`, so take the prefix maximum of `g[p][a]` over `p <= b`.
- `p > b`: the gain is `score(a, p)`, independent of `b`, so take the suffix maximum of `g[p][a] + score(a, p)` over `p > b`.

That makes each column O(n^2) and the whole DP O(n^3).

## Steps

1. Start with `g[0][a] = 0` for every `a` (the imaginary column before the first has height 0) and everything else minus infinity.
2. For each column `j`, build its prefix sums so `score(a, c) = max(0, pre[c] - pre[a])`.
3. For each current height `a`, compute the prefix maxima of `g[p][a]` and suffix maxima of `g[p][a] + score(a, p)`.
4. For each next height `b`, set `new[a][b] = max(prefix[b] + score(a, b), suffix[b + 1])`.
5. After the last column, the right neighbour has height 0, so return `max over a of g[a][0]`.

## Complexity

- **Time:** O(n^3).
- **Space:** O(n^2).
