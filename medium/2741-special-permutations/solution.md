# 2741. Special Permutations

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/special-permutations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given up to 14 distinct positive integers, count the orderings in which every two neighbours divide one another (one of them is a multiple of the other). Return the count modulo 10^9 + 7.

## Idea

Trying all `n!` orderings is far too slow, but the only thing that matters when extending a partial ordering is *which* elements are already used and *which* element is last. That is a classic Hamiltonian-path style bitmask DP: `dp[mask][last]` = number of valid orderings of exactly the elements in `mask` that end with `nums[last]`. Appending an unused `nxt` is allowed when `nums[nxt]` and `nums[last]` divide one another.

Masks only grow, so processing them in increasing numeric order handles every state after all of its predecessors.

## Steps

1. `dp[1 << i][i] = 1` for every `i`.
2. For each mask in increasing order and each `last` with `dp[mask][last] > 0`, try every `nxt` not in `mask`; if the pair divides, add `dp[mask][last]` to `dp[mask | 1 << nxt][nxt]` (mod 10^9 + 7).
3. Return the sum of `dp[full][last]` over all `last`.

## Complexity

- **Time:** O(2^n * n^2), about 3.2 million transitions for `n = 14`.
- **Space:** O(2^n * n).
