# 3836. Maximum Score Using Exactly K Pairs

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two arrays are given, plus a count `k`. Pick `k` index pairs that move strictly forward in both arrays at the same time (the pairs never cross), and score each pair by the product of its two values. Report the largest possible total. Values can be negative, so the best total can be negative too.

## Idea
This is the longest-common-subsequence shape with a fixed number of matches. Let `dp[t][i][j]` be the best total using exactly `t` pairs taken from the first `i` values of `nums1` and the first `j` values of `nums2`. The last element of either prefix is either unused, or the two last elements are paired together:

`dp[t][i][j] = max(dp[t][i-1][j], dp[t][i][j-1], dp[t-1][i-1][j-1] + nums1[i-1] * nums2[j-1])`

Because we need *exactly* `k` pairs and products may be negative, states that cannot hold `t` pairs must be minus infinity, not 0; otherwise the DP would quietly take fewer pairs.

## Steps
1. Start with layer `t = 0`: every prefix scores 0.
2. For `t = 1..k`, build a new layer with row 0 and column 0 set to minus infinity, and fill it with the recurrence above, reading the diagonal from the previous layer.
3. Return `dp[k][n][m]`.

Totals reach about `100 * 10^12`, so use 64-bit integers.

## Complexity
- **Time:** O(k * n * m), at most 10^6 cell updates.
- **Space:** O(n * m), two layers at a time.
