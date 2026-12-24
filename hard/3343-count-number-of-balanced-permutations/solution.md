# 3343. Count Number of Balanced Permutations

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-balanced-permutations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the distinct rearrangements of a digit string in which the digits at even indices and the digits at odd indices have equal sums, modulo 10^9 + 7. (LeetCode also asks to store the input in an extra variable midway; that has no effect on the answer.)

## Idea

Only which digits land on even positions matters; their order is counted afterwards. With `E = ceil(n / 2)` even slots and `O = n - E` odd slots, if digit `d` occurs `c_d` times and `a_d` copies go to even slots, the number of distinct strings is `E! · O! · Π 1 / (a_d! · (c_d - a_d)!)`. The total sum `S` must be even and the even digits must sum to `S / 2`. A knapsack DP over the ten digits, indexed by (how many digits are on even slots, their sum), adds up the products of inverse factorials.

## Steps

1. Count digits; return 0 if the total sum is odd.
2. Precompute factorials and inverse factorials modulo the prime.
3. `dp[j][s]`: weighted ways with `j` digits on even slots summing to `s`. For each digit `d` with count `c`, try every `a` in `0..c`: move to `dp[j + a][s + a·d]`, multiplying by `inv[a] · inv[c - a]`.
4. Answer `dp[E][S / 2] · E! · O!`.

## Complexity

- **Time:** O(n · E · S/2) in the worst case, about 80 · 40 · 360 steps.
- **Space:** O(E · S).
