# 1879. Minimum XOR Sum of Two Arrays

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm · [Problem on LeetCode](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of the same small length are given. Reorder the second one so that the sum of `nums1[i] XOR nums2[i]` over all positions is as small as possible, and return that sum.

## Idea

This is an assignment problem: match each element of `nums1` with a distinct element of `nums2` at cost `a XOR b`. Trying all `n!` matchings is too slow for `n = 14`, but the arrays are short enough for a bitmask over `nums2`.

Handle `nums1` in its given order. If the set of `nums2` indexes already used is `mask`, then exactly `popcount(mask)` elements of `nums1` have been matched, namely the first ones, so the mask alone describes the state. `dp[mask]` is the cheapest way to reach it; the next element of `nums1` (index `popcount(mask)`) tries every free index of `nums2`.

## Steps

1. `dp[0] = 0`, every other entry infinity.
2. For each mask in increasing order with a finite value, let `i = popcount(mask)`. If `i < n`, for every `j` not in the mask relax `dp[mask | 1 << j]` with `dp[mask] + (nums1[i] XOR nums2[j])`.
3. Return `dp[(1 << n) - 1]`.

Masks only grow, so processing them in increasing numeric order finishes each state before it is extended.

## Complexity

- **Time:** O(2^n * n).
- **Space:** O(2^n).
