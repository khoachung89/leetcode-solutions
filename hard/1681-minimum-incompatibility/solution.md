# 1681. Minimum Incompatibility

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-incompatibility/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array (at most 16 numbers) into `k` groups of equal size so that no group holds the same value twice. A group's incompatibility is its maximum minus its minimum; minimise the sum over the groups, or return -1 if no valid split exists.

## Idea

With n <= 16, sets of indexes fit in a bitmask. First precompute every **valid group**: a mask with exactly `n / k` indexes whose values are all distinct, together with its cost `max - min`. Then run a DP over masks: `dp[mask]` is the cheapest way to cover the indexes in `mask` with whole groups. To avoid building the same partition in many orders, the next group must contain the **lowest free index**, so valid groups are stored by their lowest index and only that list is scanned.

Two quick exits: if some value appears more than `k` times the answer is -1 (pigeonhole), and if the group size is 1 the answer is 0.

## Steps

1. If `n / k == 1`, return 0. If a value occurs more than `k` times, return -1.
2. For every mask with `n / k` bits and distinct values, store `cost[mask]` and add the mask to `byLow[lowest index of mask]`.
3. `dp[0] = 0`, all else infinity. For each mask in increasing order with a finite `dp`, let `low` be its lowest free index; for every group `g` in `byLow[low]` that does not overlap `mask`, relax `dp[mask | g]` with `dp[mask] + cost[g]`.
4. Return `dp[full]`, or -1 if it stayed infinite.

## Complexity

- **Time:** O(2^n · n) to build the groups plus, for the DP, the reachable masks times the groups that start at their lowest free index; well under a second for n = 16.
- **Space:** O(2^n).
