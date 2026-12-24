# 1799. Maximize Score After N Operations

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Backtracking, Bit Manipulation, Number Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/maximize-score-after-n-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of `2n` positive integers is emptied in `n` operations. Operation number `i` (counting from 1) removes two elements and earns `i` times their greatest common divisor. Return the largest total that can be earned.

## Idea

The array has at most 14 elements, so the set of already-used elements fits in a bitmask (at most 2^14 states). The number of used elements tells which operation comes next: after `2t` removals the next operation is number `t + 1`. So the state does not need to remember the order of earlier pairs, only which elements are gone.

`dp[mask]` = best score after removing exactly the elements in `mask`. From a reachable mask, try every pair `(i, j)` of unused elements as the next operation. All pairs must be tried, not just those containing the lowest free element, because the multiplier depends on *when* a pair is taken: a pair with a large gcd should be saved for a later, more valuable operation.

The pairwise gcds are computed once up front.

## Steps

1. Precompute `g[i][j] = gcd(nums[i], nums[j])`.
2. `dp[0] = 0`, every other entry -1 (unreachable).
3. For masks in increasing order with `dp[mask] >= 0`: let `op = popcount(mask) / 2 + 1`; for every pair of free indexes `i < j`, relax `dp[mask | bit i | bit j]` with `dp[mask] + op * g[i][j]`.
4. Return `dp[full mask]`.

## Complexity

- **Time:** O(2^m * m^2) with `m = 2n <= 14`, plus O(m^2 log V) for the gcd table.
- **Space:** O(2^m + m^2).
