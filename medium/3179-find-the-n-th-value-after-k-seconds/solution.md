# 3179. Find the N-th Value After K Seconds

**Difficulty:** Medium · **Tags:** Array, Math, Simulation, Combinatorics, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start with `n` ones. Every second, each element is replaced at the same time by the sum of itself and everything before it. Return the last element after `k` seconds, modulo `10^9 + 7`.

## Idea

"Each element becomes the sum of itself and all before it" is exactly a prefix-sum pass, and doing it in place from left to right gives the right result because `a[i - 1]` has already become its own prefix sum. So simulate `k` passes, reducing modulo `10^9 + 7` at each step; with `n, k ≤ 1000` that is at most a million additions.

The values form Pascal's triangle along diagonals: after `k` passes the last element equals `C(n + k - 1, k)` (the number of ways to distribute `k` steps over `n` positions). The tests were checked against that formula, which also gives an O(n + k) solution with factorials and modular inverses.

## Steps

1. `a = [1] * n`.
2. Repeat `k` times: for `i = 1..n-1`, `a[i] = (a[i] + a[i - 1]) % MOD`.
3. Return `a[n - 1]`.

## Complexity

- **Time:** O(n · k).
- **Space:** O(n).
