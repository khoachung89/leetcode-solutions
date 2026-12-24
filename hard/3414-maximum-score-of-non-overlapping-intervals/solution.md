# 3414. Maximum Score of Non-overlapping Intervals

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-of-non-overlapping-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each interval `[l, r]` (endpoints inclusive) has a weight. Choose at most 4 intervals that pairwise share no point and have the largest total weight; among all such choices return the lexicographically smallest list of their original indexes.

## Idea

This is weighted interval scheduling with a cap on the count and a tie-break. Sort the intervals by start. For the interval at sorted position `t`, the next interval compatible with it is the first one whose start is **strictly** greater than its end (a shared endpoint counts as overlap); binary search finds that position `nxt[t]`.

Let `dp[t][c]` be the best choice of at most `c` intervals among sorted positions `t..n-1`, where "best" means larger weight, and on equal weight the lexicographically smaller **sorted** index list (the listed order of a fixed set is free, and sorted is its smallest arrangement). Then

`dp[t][c] = better(dp[t+1][c], interval t + dp[nxt[t]][c-1])`.

Carrying the whole index list (at most 4 numbers) in each state makes the tie-break exact: comparing two candidate sets is just comparing two short sorted lists. Because every weight is positive and the comparison is a total order, the optimal state for each `(t, c)` is unique, and the recurrence keeps it.

## Steps

1. Sort positions by start; compute `nxt[t]` by binary search over the sorted starts (`bisect_right` on the end).
2. Fill `dp` from `t = n-1` down to 0 for `c = 1..4`, comparing "skip" and "take"; "take" appends the original index and re-sorts (at most 4 items).
3. Return the list stored in `dp[0][4]`.

## Complexity

- **Time:** O(n log n) for sorting and binary search, plus O(n) states with O(1) work (lists of length at most 4).
- **Space:** O(n) states, each holding at most 4 indexes.

Weights sum to about 4 · 10^9, so C# keeps the weight in `long`.
