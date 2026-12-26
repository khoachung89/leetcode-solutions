# 650. 2 Keys Keyboard

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/2-keys-keyboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A notepad starts with one `A`. The only operations are "copy everything on screen" and "paste the last copy". Return the fewest operations needed to have exactly `n` copies of `A`.

## Idea

Group the operations into blocks: one Copy All followed by `k - 1` Pastes. Such a block costs `k` operations and multiplies the count by `k`. So reaching `n` means writing `n = k₁ · k₂ · ... · kₘ` and paying `k₁ + k₂ + ... + kₘ`.

Splitting a factor never hurts: for `a, b ≥ 2`, `a + b ≤ a · b`. So the cheapest factorisation uses only primes, and the answer is the sum of the prime factors of `n` counted with multiplicity (0 for `n = 1`).

A DP `dp[i] = min over divisors j of i of dp[j] + i / j` gives the same result in O(n√n); trial division is enough here.

## Steps

1. `steps = 0`, `d = 2`.
2. While `n > 1`: while `d` divides `n`, add `d` to `steps` and divide `n` by `d`; then increase `d`.
3. Return `steps`.

## Complexity

- **Time:** O(n) in the worst case (n prime) with plain trial division; O(√n) if you stop at √n and add the leftover prime.
- **Space:** O(1).
