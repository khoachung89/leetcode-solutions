# 3789. Minimum Cost to Acquire Required Items

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-acquire-required-items/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Three kinds of items can be bought: one that counts toward requirement 1, one that counts toward requirement 2, and one that counts toward both. Each has its own price. Reach at least `need1` units of the first requirement and `need2` of the second at the lowest total price.

## Idea
Fix `k`, the number of combined items. The rest is forced: buy `max(0, need1 - k)` items of the first kind and `max(0, need2 - k)` of the second. So the cost is

`f(k) = k * costBoth + max(0, need1 - k) * cost1 + max(0, need2 - k) * cost2`.

Buying more than `max(need1, need2)` combined items only adds cost, so `k` ranges over `0..max(need1, need2)`. On that range `f` is linear between the bends at `min(need1, need2)` and `max(need1, need2)`, and a linear piece is minimised at one of its ends. Hence it is enough to evaluate `f` at `0`, `min(need1, need2)` and `max(need1, need2)`. The needs can reach about 10^9, so a loop over `k` would be too slow, and the result needs 64-bit integers.

## Steps
1. Define `f(k)` as above.
2. Return `min(f(0), f(min(need1, need2)), f(max(need1, need2)))`.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
