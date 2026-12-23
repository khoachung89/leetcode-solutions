# 629. K Inverse Pairs Array

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/k-inverse-pairs-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the permutations of `1..n` that have exactly `k` inverse pairs (positions `i < j` with the larger number first). The count is returned modulo `10^9 + 7`.

## Idea

Build permutations by adding numbers in increasing order. Take any arrangement of `1..i-1` and insert `i`, the largest so far. Placing it `p` positions from the right end creates exactly `p` new inverse pairs (it is bigger than everything it jumps over) and leaves the old pairs unchanged. `p` ranges over `0..i-1`, so

`dp[i][j] = dp[i-1][j] + dp[i-1][j-1] + ... + dp[i-1][j-i+1]`

(terms with a negative index are 0). Summing a window of `i` terms naively costs O(n·k·n). But the window for `j` is the window for `j - 1` shifted by one, giving the O(1) update

`dp[i][j] = dp[i][j-1] + dp[i-1][j] - dp[i-1][j-i]`.

## Steps

1. `prev = [1, 0, ..., 0]` (one number, zero pairs).
2. For `i = 2..n`, fill `cur[j]` for `j = 0..k` with `cur[j-1] + prev[j]`, minus `prev[j-i]` when `j >= i`, taken modulo `10^9 + 7` (add the modulus back if the subtraction went negative).
3. Swap rows; return `prev[k]`.

## Complexity

- **Time:** O(n · k).
- **Space:** O(k), two rows.

One could also stop a row early at `j > i*(i-1)/2` (the maximum number of pairs), but it is not needed for the limits.
