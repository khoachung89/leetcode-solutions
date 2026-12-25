# 746. Min Cost Climbing Stairs

**Difficulty:** Easy · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/min-cost-climbing-stairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each step has a price you pay when you leave it, and from a step you can climb one or two steps. You may start on step 0 or step 1. Find the cheapest way to get past the last step.

## Idea

Let `best(i)` be the cheapest cost to stand on step `i` (the top is step `n`). You reach step `i` either from `i - 1`, paying `cost[i-1]`, or from `i - 2`, paying `cost[i-2]`. Starting on step 0 or 1 is free, so `best(0) = best(1) = 0`. Each value needs only the two before it, so two variables suffice.

## Steps

1. `a = best(i-2) = 0`, `b = best(i-1) = 0`.
2. For `i = 2 .. n`: `a, b = b, min(b + cost[i-1], a + cost[i-2])`.
3. Return `b`, which is `best(n)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
