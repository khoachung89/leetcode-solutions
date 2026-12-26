# 1690. Stone Game VII

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-vii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players take turns removing the leftmost or rightmost stone of a row. The mover scores the sum of the stones that remain after the removal. Both play optimally; the first wants to maximize and the second to minimize the gap between their totals. Return that gap.

## Idea

Both goals are the same thing seen from opposite sides, so let every player maximize *their own score minus the opponent's* from the current position. For the stones `i..j`, let `dp[i][j]` be that best difference for whoever moves now. Removing stone `i` earns `sum(i+1..j)` and hands the opponent `dp[i+1][j]`; removing stone `j` earns `sum(i..j-1)` and hands over `dp[i][j-1]`:

`dp[i][j] = max(sum(i+1..j) - dp[i+1][j], sum(i..j-1) - dp[i][j-1])`, with `dp[i][i] = 0`.

Prefix sums give each range sum in O(1). Rows only depend on the row below, so one array is enough when `i` runs from right to left and `j` from left to right.

## Steps

1. Build `prefix` so that `sum(a..b) = prefix[b+1] - prefix[a]`.
2. Start with `dp` all zeros (single stones score nothing).
3. For `i` from `n-2` down to `0`, and `j` from `i+1` to `n-1`: before the update `dp[j]` still holds `dp[i+1][j]`, and `dp[j-1]` already holds `dp[i][j-1]`; apply the recurrence.
4. Return `dp[n-1]`.

## Complexity

- **Time:** O(n^2) states with O(1) work each.
- **Space:** O(n) for the prefix sums and one DP row.
