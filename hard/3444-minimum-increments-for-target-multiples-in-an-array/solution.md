# 3444. Minimum Increments for Target Multiples in an Array

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Bit Manipulation, Number Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may add 1 to any array element, any number of times. Find the fewest additions so that every value in `target` (at most four of them) divides at least one array element.

## Idea

One element can serve several targets at once if it becomes a multiple of their lcm. With at most 4 targets there are only 16 subsets, so for each element `x` and subset `S` the cost is `(L - x mod L) mod L` with `L = lcm(S)`. Then it is a knapsack over elements: `dp[mask]` is the cheapest way to cover the targets in `mask` with the elements seen so far; each new element may cover any submask of what is still missing.

An lcm can reach about 10^16, but the answer never exceeds about 4 · 10^4 (give each target its own element, which is possible since there are at least as many elements as targets). So any lcm above 10^9 is useless; capping it keeps all arithmetic small in every language.

## Steps

1. Precompute `lcm[mask]` for every non-empty subset of targets (capped).
2. `dp[0] = 0`, others infinity.
3. For each element, compute `cost[sub]`, then `new[mask] = min(dp[mask], dp[mask ^ sub] + cost[sub])` over all non-empty submasks `sub` of `mask`.
4. Return `dp[full]`.

## Complexity

- **Time:** O(n · 3^m) with `m <= 4`, i.e. O(81 n).
- **Space:** O(2^m).
