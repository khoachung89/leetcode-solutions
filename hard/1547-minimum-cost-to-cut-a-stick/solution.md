# 1547. Minimum Cost to Cut a Stick

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A stick of length `n` must be cut at every listed position. Each cut costs the length of the piece being cut at that moment. Choose the order of cuts that minimises the total cost.

## Idea

Sort the cuts and add the two ends `0` and `n`, giving points `pts[0..m-1]`. Think about the piece between `pts[i]` and `pts[j]`: whichever cut `k` inside it is made **first** costs `pts[j] - pts[i]`, and afterwards the two halves are independent. That is the classic interval DP (like matrix-chain multiplication):

`dp[i][j] = pts[j] - pts[i] + min over i < k < j of (dp[i][k] + dp[k][j])`, with `dp[i][i+1] = 0`.

The DP is indexed by cuts, not by stick length, so it stays small even when `n` is huge.

## Steps

1. Build `pts = [0] + sorted(cuts) + [n]`.
2. For gaps `2 .. m-1` and every `i`, set `j = i + gap` and fill `dp[i][j]` with the recurrence.
3. Return `dp[0][m-1]`.

## Complexity

- **Time:** O(m^3) where `m` is the number of cuts plus 2.
- **Space:** O(m^2).
