# 920. Number of Music Playlists

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-music-playlists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count playlists of a fixed length built from `n` distinct songs, where every song appears at least once and a song may be replayed only after `k` other songs have played since its last play. Answer modulo 1e9+7.

## Idea

Build the playlist slot by slot and remember only how many **distinct** songs have appeared so far. Let `dp[i][j]` be the number of playlists of length `i` using exactly `j` distinct songs. The last slot is either:

- a song never played before: there are `n - (j - 1)` such songs, from `dp[i-1][j-1]`;
- a replay: the previous `k` slots hold `k` different songs (the gap rule forces that once `j > k`), so of the `j` songs already used, `j - k` may be replayed, from `dp[i-1][j]`.

The answer is `dp[goal][n]`. Which songs exactly were used does not matter, only how many, which is what makes the count multiply cleanly.

## Steps

1. `dp[0][0] = 1`.
2. For each length `i = 1..goal` and `j = 1..n`: `dp[i][j] = dp[i-1][j-1] * (n - j + 1) + dp[i-1][j] * max(j - k, 0)`, modulo 1e9+7.
3. Keep only the previous row; return `dp[goal][n]`.

## Complexity

- **Time:** O(goal * n).
- **Space:** O(n) with a rolling row.
