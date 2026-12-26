# 1626. Best Team With No Conflicts

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/best-team-with-no-conflicts/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each player has a score and an age. Pick a team with the largest total score such that no younger player has a strictly higher score than an older player. Players of the same age never conflict.

## Idea

Sort the players by age, breaking ties by score. In that order, a team is conflict-free exactly when its scores never decrease: for two players of different ages the older one comes later and must not score less, and for two of the same age the tie-break already put the lower score first. So the task becomes the **maximum-sum non-decreasing subsequence** of the sorted scores, a weighted cousin of the longest increasing subsequence.

`dp[i]` is the best total of a team whose last member (in sorted order) is player `i`: player `i`'s score plus the best `dp[j]` over earlier players `j` with a score not above it.

## Steps

1. Sort the players by `(age, score)`.
2. For each `i`, set `dp[i] = score[i] + max(dp[j])` over `j < i` with `score[j] <= score[i]` (0 if none).
3. Return the largest `dp[i]`.

With n ≤ 1000 the quadratic loop is fast. (A Fenwick tree indexed by score would bring it to O(n log n).)

## Complexity

- **Time:** O(n²), after an O(n log n) sort.
- **Space:** O(n).
