# 4041. Minimum Operations to Form Subset Sum II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same as problem 4040, but doublings and halvings may now be mixed in any order. Find the fewest operations so that a subset sums to `sum`, or `-1`.

## Idea
Doubling right after halving clears the lowest bit; halving right after doubling undoes it. So every sequence ends at a value of the form `(x >> d) << m` (halve `d` times, then double `m` times), and that order is never more expensive. Enumerate all `d` (until the value reaches 0) and all `m` (while the value stays `<= sum`), keep the cheapest cost per value, and run the same group knapsack as in 4040. For example `3 -> 1 -> 2` turns 3 into 2 with two operations, which was impossible in 4040.

## Steps
1. For each element, for each `d` with `x >> d > 0`, for each `m` with `(x >> d) << m <= sum`, record cost `d + m` (keep the minimum per value).
2. Group knapsack: `dp[s]` minimal cost for total `s`, each element contributes at most one option.
3. Return `dp[sum]` or `-1`.

## Complexity
- **Time:** O(n · sum · log² sum) in the worst case (fewer distinct values in practice).
- **Space:** O(sum).
