# 1994. The Number of Good Subsets

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Counting, Number Theory, Bitmask, Sieve Theory · [Problem on LeetCode](https://leetcode.com/problems/the-number-of-good-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Values lie between 1 and 30. Count the subsets of positions (modulo 10^9 + 7) whose product is a product of distinct primes, each prime at most once, with the product greater than 1.

## Idea

Only 10 primes are at most 30, so the set of primes a product uses fits in a 10-bit mask. A value with a squared prime factor (4, 8, 9, 12, ...) can never appear. Every other value above 1 has a fixed prime mask, and two values can both appear only if their masks are disjoint; in particular the same value can appear at most once (its mask would overlap itself). So we process each distinct value 2..30 once, like a 0/1 knapsack: `dp[mask]` counts ways to choose values with exactly that prime set, and choosing value `x` multiplies by how many copies of `x` there are. Ones do not change the product, so each of the `2^count(1)` subsets of ones can be added to any good subset.

## Steps

1. Count occurrences of each value 1..30.
2. `dp[0] = 1`. For each value `x` in 2..30 present in the input and square-free, compute its prime mask.
3. For every mask `s` from high to low with `s & mask == 0`, add `dp[s] * cnt[x]` to `dp[s | mask]`.
4. Sum `dp[s]` for all non-empty masks and multiply by `2^cnt[1]`, all modulo 10^9 + 7.

## Complexity

- **Time:** O(n + 30 · 2^10), constant after counting.
- **Space:** O(2^10).
