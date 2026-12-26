# 494. Target Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Backtracking, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put a `+` or `-` in front of each number of a non-negative array and count how many sign choices make the expression equal to a target.

## Idea

Let `P` be the sum of numbers with `+` and `N` the sum with `-`. Then `P - N = target` and `P + N = total`, so `P = (total + target) / 2`. The question becomes: how many subsets sum to that value? If `total + target` is odd or `|target| > total`, the answer is 0. Counting subsets with a given sum is a 0/1 knapsack: `ways[s]` is the number of ways to reach sum `s` with the numbers seen so far, updated from high `s` to low so each number is used at most once. Zeros double the count, which this update handles naturally (`ways[s] += ways[s - 0]`).

## Steps

1. Compute `total`. If `|target| > total` or `(total + target)` is odd, return 0.
2. `goal = (total + target) / 2`; `ways = [1, 0, ..., 0]` of size `goal + 1`.
3. For each `x`, for `s` from `goal` down to `x`: `ways[s] += ways[s - x]`.
4. Return `ways[goal]`.

## Complexity

- **Time:** O(n · goal), with `goal <= total`.
- **Space:** O(goal).
