# 3937. Minimum Operations to Make Array Modulo Alternating I

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
One step adds or subtracts 1 from an element. Make all even-index elements share one remainder `x` modulo `k` and all odd-index elements share a different remainder `y`, using as few steps as possible.

## Idea
Elements are independent once `x` and `y` are fixed. Moving a value with remainder `a` to remainder `r` takes `|a - r|` steps one way or `k - |a - r|` the other way round the residue circle, so its cost is the smaller of the two. Because `k <= 100`, precompute for each parity and each remainder `r` the total cost of sending that parity's elements to `r`. Then try every pair `x != y` and take the cheapest `cost_even[x] + cost_odd[y]`. (The distinctness rule is the only thing linking the two halves; without it each half would pick its own best remainder.)

## Steps
1. For every index `i` and every `r` in `0..k-1`, add `min(d, k - d)` with `d = |nums[i] % k - r|` to `cost[i % 2][r]`.
2. Return the minimum of `cost[0][x] + cost[1][y]` over `x != y`.

## Complexity
- **Time:** O(n·k + k²).
- **Space:** O(k).
