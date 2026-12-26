# 1140. Stone Game II

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately take the next `X` piles from the front of a row, where `1 <= X <= 2M` and `M` (starting at 1) grows to `max(M, X)` after each move. Both play optimally; return the number of stones the first player ends up with.

## Idea

The game is zero-sum: whatever is left in `piles[i:]` is split between the two players. So if `dp[i][m]` is the most the player to move can collect from position `i` with parameter `m`, then after taking `X` piles the opponent collects `dp[i+X][max(m, X)]` and the mover gets **everything else**:

`dp[i][m] = max over X of (suffix[i] - dp[i+X][max(m, X)])`

where `suffix[i]` is the total of `piles[i:]`. This avoids tracking the two scores separately. When `i + 2m >= n` the mover can simply take all remaining piles.

## Steps

1. Build suffix sums `suffix[i]`.
2. Fill `dp[i][m]` for `i` from `n - 1` down to 0 and `m` from 1 to `n`:
   - if `i + 2m >= n`, `dp[i][m] = suffix[i]`;
   - otherwise take the best `suffix[i] - dp[i+X][max(m, X)]` for `X` in `1..2m`.
3. Return `dp[0][1]`.

## Complexity

- **Time:** O(n³): n² states, up to 2m choices each.
- **Space:** O(n²).
