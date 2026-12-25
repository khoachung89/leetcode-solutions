# 3987. Minimum Total Cost to Process All Elements

**Difficulty:** Medium · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
We start with `k` units and spend `nums[i]` units on each element, left to right. Whenever we are short we may add `k` units; the first addition costs 1, the second 2, and so on. Return the cheapest total cost modulo 10^9 + 7.

## Idea
The cost of `t` additions is `1 + 2 + ... + t`, which only depends on how many additions we make in total, not on when. So we just need the fewest additions.

Before handling element `i` we must have `k * (1 + additions so far) >= nums[0] + ... + nums[i]`. Prefix sums only grow, so the binding constraint is the full sum `S`: we need `t = ceil(S / k) - 1` additions, and adding lazily (only when short) achieves exactly that. The answer is `t * (t + 1) / 2 mod 10^9 + 7`.

`t` can reach about 10^14, so the product needs big integers or a modular reduction: halve the even factor first, reduce both factors, then multiply.

## Steps
1. `S = sum(nums)` (64-bit).
2. `t = ceil(S / k) - 1`.
3. Return `t * (t + 1) / 2` modulo 10^9 + 7.

## Complexity
- **Time:** O(n) to sum.
- **Space:** O(1).
