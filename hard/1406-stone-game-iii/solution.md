# 1406. Stone Game III

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately take one, two or three stones from the front of a row of valued stones (values can be negative); each adds the values taken to their score. With both playing optimally, say whether the first player wins, loses or ties.

## Idea

Only the remaining suffix matters, and the game is zero-sum, so describe each state by a single number: `dp[i]` = the best possible (my score minus opponent's score) for whoever moves when stones `i..n-1` remain. If the mover takes `k` stones worth `S`, the opponent then gets `dp[i+k]` from the same viewpoint, so the mover's difference is `S - dp[i+k]`. Hence

`dp[i] = max over k in {1,2,3} (sum of stoneValue[i..i+k-1] - dp[i+k])`, with `dp[n] = 0`.

The sign of `dp[0]` decides the result. Since each state depends only on the next three, four rolling cells suffice.

## Steps

1. Keep `dp` as four cells indexed by `i % 4`, all 0 (this covers `dp[n]`).
2. For `i` from `n-1` down to 0, try taking 1 to 3 stones (not past the end), accumulating their sum, and keep the maximum of `sum - dp[i+k]`.
3. Return "Alice" if `dp[0] > 0`, "Bob" if it is negative, else "Tie".

Note that the mover must take at least one stone even if every option is negative, so the maximum starts at minus infinity rather than 0.

## Complexity

- **Time:** O(n), three options per position.
- **Space:** O(1) with the rolling array.
