# 956. Tallest Billboard

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Knapsack Problem · [Problem on LeetCode](https://leetcode.com/problems/tallest-billboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each rod can go to the left support, the right support, or be left out. Both supports must end up with the same total height; return the largest such height (0 if only empty supports work).

## Idea

Trying 3ⁿ assignments is impossible for 20 rods. What matters about a partial assignment is only the *difference* between the two heights; among assignments with the same difference, the one with the taller shorter side is always at least as good. So keep `dp[d]` = the best height of the shorter support for difference `d`. The sum of the rods (at most 5000) bounds `d`.

Each rod gives three transitions from state `(d, short)`: skip it; add it to the taller side (`d + r`, short unchanged); add it to the shorter side (if `r <= d` the difference becomes `d - r` and short grows by `r`; otherwise the old taller side, `short + d`, becomes the shorter one and the difference is `r - d`). The answer is `dp[0]`.

## Steps

1. `dp[0] = 0`, every other entry `-1` (unreachable).
2. For each rod, copy `dp` into `cur`, apply the two "use the rod" transitions from every reachable `d` of the old `dp` into `cur` with `max`, then set `dp = cur` (the copy is the "skip" choice and keeps each rod used once).
3. Return `dp[0]`.

## Complexity

- **Time:** O(n · S), where S is the sum of the rods.
- **Space:** O(S).
