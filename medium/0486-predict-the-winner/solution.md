# 486. Predict the Winner

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Recursion, Minimax, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/predict-the-winner/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately take a number from either end of an array and add it to their score; both play optimally. Decide whether the first player ends with a score at least as high as the second (a tie counts as a win for the first player).

## Idea

Instead of tracking two scores, track the **difference** "score of the player about to move minus score of the other player" for every remaining segment `nums[i..j]`. If the mover takes `nums[i]`, the opponent then faces `nums[i+1..j]` and gets the difference `f(i+1, j)` in their favour, so the mover's difference is `nums[i] - f(i+1, j)`. Likewise for the right end. Hence

`f(i, j) = max(nums[i] - f(i+1, j), nums[j] - f(i, j-1))`, with `f(i, i) = nums[i]`.

Player 1 wins exactly when `f(0, n-1) >= 0`.

## Steps

1. Start with `dp[j] = nums[j]` (segments of length 1).
2. For `i` from `n - 2` down to 0, and `j` from `i + 1` up to `n - 1`: `dp[j] = max(nums[i] - dp[j], nums[j] - dp[j - 1])`. Before the update `dp[j]` still holds `f(i+1, j)`, and `dp[j-1]` already holds `f(i, j-1)`.
3. Return `dp[n - 1] >= 0`.

## Complexity

- **Time:** O(n²) over all segments.
- **Space:** O(n) with the one-row table.
