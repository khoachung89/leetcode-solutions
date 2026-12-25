# 2787. Ways to Express an Integer as Sum of Powers

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count, modulo 10^9 + 7, the sets of distinct positive integers whose `x`-th powers add up to exactly `n`.

## Idea

Only the bases `b` with `b^x <= n` can ever be used, and each is either in the set or not. That is a 0/1 knapsack where the items are the powers `1^x, 2^x, ...` and we count the ways to fill a capacity of exactly `n`. Let `dp[s]` be the number of ways to reach sum `s` with the items processed so far. Adding item `p` gives `dp[s] += dp[s - p]`; looping `s` from high to low makes sure `dp[s - p]` still describes sets that do not contain `p`, so no base is used twice. Because we process the items in a fixed order, each set is counted once, not once per ordering.

## Steps

1. `dp = [1, 0, 0, ..., 0]` of length `n + 1` (the empty set reaches 0).
2. For `b = 1, 2, ...` while `p = b^x <= n`: for `s` from `n` down to `p`, `dp[s] = (dp[s] + dp[s - p]) mod M`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n · n^(1/x)), at most O(n^2) when `x = 1`.
- **Space:** O(n).
