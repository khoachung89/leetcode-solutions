# 3260. Find the Largest Palindrome Divisible by K

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming, Greedy, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return, as a string, the largest palindrome with exactly `n` digits (no leading zero) that is divisible by `k`, where `k` is a single digit from 1 to 9.

## Idea

A palindrome is decided by its first `ceil(n / 2)` digits; digit `d` at the mirrored positions `i` and `n - 1 - i` adds `d * (10^i + 10^(n-1-i))` to the number (once if they are the same middle position). Working modulo `k`, each pair `i` has a weight `w[i]`, and the number is divisible by `k` when the weighted digits sum to 0 mod `k`.

To make the number largest, choose digits greedily from the outside in, largest first, but only if the remaining pairs can still fix the remainder. That feasibility is a tiny DP: `can[i][r]` says whether pairs `i..end` can add exactly `r` mod `k`. It is filled from the inside out: `can[i][(r + d * w[i]) % k]` is true whenever `can[i + 1][r]` is, for any digit `d`.

The greedy then walks outward to inward with the remainder the later pairs still have to supply, and takes the biggest digit that leaves a reachable remainder. An answer always exists: the number written with `n` copies of the digit `k` is a palindrome and a multiple of `k`. So the first pair has a feasible non-zero digit, and since digits are tried from 9 down, the greedy never starts with 0.

## Steps

1. `pw[p] = 10^p mod k`; `w[i] = (pw[i] + pw[n-1-i]) mod k` for a pair, `pw[i]` for the middle digit.
2. Fill `can` from the last pair back to the first.
3. `need = 0`; for each pair from the outside, take the largest `d` with `can[i + 1][(need - d * w[i]) mod k]` and update `need`.
4. Write the chosen half and its mirror.

## Complexity

- **Time:** O(n * k * 10).
- **Space:** O(n * k) for the table.
