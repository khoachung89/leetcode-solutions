# 3653. XOR After Range Multiplication Queries I

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/xor-after-range-multiplication-queries-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query multiplies every `k`-th element of a range (starting at its left end) by `v`, modulo 1e9+7. After applying all queries in order, return the XOR of the array.

## Idea

The sizes in this version are small (n and q up to about a thousand), so following each query literally costs at most n steps per query. Multiplication modulo a prime commutes, so the order of queries does not even matter for the final values.

## Steps

1. Copy `nums`.
2. For each query `[l, r, k, v]`, walk `idx = l, l+k, ...` up to `r` and set `nums[idx] = nums[idx] * v % MOD`.
3. XOR all values and return the result.

## Complexity

- **Time:** O(q * n) in the worst case (step 1).
- **Space:** O(n) for the copy.
