# 1420. Build Array Where You Can Find The Maximum Exactly K Comparisons

**Difficulty:** Hard · **Tags:** Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count arrays of length `n` with values in `1..m` in which the running maximum, scanned from left to right, is updated exactly `k` times (the first element counts as the first update). Return the count modulo 10^9 + 7.

## Idea

When we append a value, all that matters is the current maximum `j` and how many updates (`c`) happened so far. Appending a value `<= j` (there are `j` of them) leaves the state unchanged; appending a value `v > j` moves to state `(v, c + 1)`. Reading it backwards, the ways to reach `(j, c)` at the next length are:

`new[j][c] = dp[j][c] * j + sum over j' < j of dp[j'][c - 1]`

The sum is a prefix sum over the maximum, accumulated while `j` increases, so each state costs O(1).

## Steps

1. If `k == 0` or `k > m`, return 0 (each update needs a strictly larger value).
2. Length 1: `dp[j][1] = 1` for every `j`.
3. For each further length, for each cost `c`, sweep `j = 1..m` with a running `prefix` of `dp[j'][c - 1]` and fill `new[j][c]` by the formula above.
4. Answer: the sum of `dp[j][k]` over all `j`.

## Complexity

- **Time:** O(n · m · k).
- **Space:** O(m · k), keeping only two layers.
