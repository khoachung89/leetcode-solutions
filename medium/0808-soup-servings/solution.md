# 808. Soup Servings

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/soup-servings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two soups start with `n` ml each. Each turn one of four servings is picked with equal chance, taking (100, 0), (75, 25), (50, 50) or (25, 75) ml from A and B (or whatever is left). Return the probability that A runs out first, plus half the probability that both run out on the same turn.

## Idea

Every amount is a multiple of 25, so count in units of 25 ml: servings become (4,0), (3,1), (2,2), (1,3), and the state is `(a, b)` units left. `f(a, b)` is the average of the four next states, with `f(0,0) = 0.5`, `f(0,b) = 1`, `f(a,0) = 0`. A drains faster on average, so `f(n, n)` tends to 1 as `n` grows; from `n = 4800` on it is within `1e-5` of 1, which caps the table at 192 × 192.

## Steps

1. If `n >= 4800`, return 1.
2. Let `m = ceil(n / 25)` and fill `dp[a][b]` for `0 <= a, b <= m` in increasing order with the base cases above and `dp[a][b] = 0.25 · Σ dp[max(0, a-x)][max(0, b-y)]`.
3. Return `dp[m][m]`.

## Complexity

- **Time:** O(m²) with `m <= 192`, so effectively constant.
- **Space:** O(m²).
