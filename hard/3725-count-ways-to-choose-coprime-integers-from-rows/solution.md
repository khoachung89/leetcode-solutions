# 3725. Count Ways to Choose Coprime Integers from Rows

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Matrix, Combinatorics, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick one number from every row of the matrix and count, modulo 10^9 + 7, the choices whose overall gcd is 1.

## Idea

All values are at most 150, so the gcd of the choices so far is a small number. Keep `dp[g]` = number of ways to pick from the rows processed so far with gcd `g`; start with `dp[0] = 1` (gcd(0, x) = x). A row with value counts `cnt[x]` sends `dp[g] * cnt[x]` to `gcd(g, x)`. Grouping equal values keeps each row at O(V^2) work for V = 150.

## Steps

1. `dp = [1, 0, 0, ...]` indexed by gcd.
2. For each row, count its values and build a new table: for every `g` with `dp[g] > 0` and every present `x`, add `dp[g] * cnt[x]` to `ndp[gcd(g, x)]` modulo the prime.
3. Return `dp[1]`.

## Complexity

- **Time:** O(m * (V^2 log V + n)) with V = max value.
- **Space:** O(V).
