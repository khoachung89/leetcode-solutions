# 416. Partition Equal Subset Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/partition-equal-subset-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether an array of positive integers can be split into two groups with the same sum.

## Idea

Two equal halves means one group sums to exactly half of the total, and the rest automatically forms the other half. So the question becomes subset sum: is `total / 2` reachable by picking each number at most once? An odd total is impossible right away. Keep a boolean table `reachable[s]` over sums `0..target`. Adding a number `x` makes `s` reachable when `s - x` was reachable before `x` was considered; iterating `s` downward makes sure we read the old values, so each number is used at most once (the classic 0/1 knapsack trick).

## Steps

1. If the total is odd, return false. Let `target = total / 2`.
2. `reachable[0] = true`, everything else false.
3. For each `x`, for `s` from `target` down to `x`: `reachable[s] |= reachable[s - x]`. Stop early once `reachable[target]` is true.
4. Return `reachable[target]`.

## Complexity

- **Time:** O(n · target).
- **Space:** O(target).
