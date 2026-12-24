# 1770. Maximum Score from Performing Multiplication Operations

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You apply the multipliers one by one; at each step you remove an element from either end of `nums`, multiply it by the current multiplier and add the product to your score. Maximise the final score.

## Idea

Greedy (always taking the larger product) fails because an early choice changes which elements are reachable later. The state that matters is small: after `i` operations, if `left` of them took from the front, then `i - left` took from the back, so the remaining array is fully determined by `(i, left)`. The right element to take is `nums[n - 1 - (i - left)]`. That gives an O(m²) DP independent of `n`.

`dp[i][left]` = best score obtainable from operation `i` to the end, given `left` front removals so far:

`dp[i][left] = max(mult[i] * nums[left] + dp[i+1][left+1], mult[i] * nums[right] + dp[i+1][left])`, with `dp[m][*] = 0`.

## Steps

1. Start with the row for `i = m`, all zeros.
2. For `i` from `m - 1` down to 0, compute the row for `i` (indices `left = 0..i`) from the row for `i + 1`.
3. Return `dp[0][0]`.

## Complexity

- **Time:** O(m²).
- **Space:** O(m), keeping only one row at a time.
