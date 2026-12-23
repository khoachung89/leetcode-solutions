# 312. Burst Balloons

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/burst-balloons/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Balloons in a row carry numbers. Bursting one earns the product of its number and its two current neighbours (a missing neighbour counts as 1), after which those neighbours become adjacent. Burst all of them in the order that earns the most.

## Idea

Thinking about which balloon to burst *first* fails: afterwards its neighbours touch, so the two sides are no longer independent. Flip the question and choose which balloon `k` is burst *last* inside an open interval `(l, r)`. While the balloons between `l` and `k` and between `k` and `r` are being burst, `k` is still standing and walls them off, so the two sides really are independent subproblems. When `k` finally goes, its neighbours are exactly `l` and `r`, earning `vals[l] * vals[k] * vals[r]`. Padding the row with a 1 at each end makes the whole row the interval `(0, m - 1)`.

## Steps

1. `vals = [1] + nums + [1]`, `m = len(vals)`.
2. `dp[l][r]` = best coins for bursting everything strictly between `l` and `r`; it is 0 when `r - l < 2`.
3. For gaps `r - l` from 2 up to `m - 1`, and each `l`:
   `dp[l][r] = max over l < k < r of dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r]`.
4. Return `dp[0][m - 1]`.

## Complexity

- **Time:** O(n³): O(n²) intervals, O(n) choices of `k` each.
- **Space:** O(n²) for the table.
