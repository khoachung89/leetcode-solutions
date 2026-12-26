# 4074. Maximum Product Pair With Target Sum

**Difficulty:** Easy · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-pair-with-target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Among pairs of different indices whose values add up to `target` with the first value strictly larger, return one pair of indices with the largest product, or `[-1, -1]` if there is none.

## Idea
For a fixed sum, the partner of `x` is forced: `y = target - x`. So remember where each value first occurs, then try each element as the larger one. The strict inequality `x > y` also guarantees the two indices differ. Keep the pair with the largest product; any pair achieving it is accepted.

## Steps
1. Map every value to its first index.
2. For each index `i` with `x = nums[i]`, set `y = target - x`; if `x > y` and `y` is in the map, the pair `[i, first[y]]` is valid.
3. Keep the valid pair with the largest product.

## Complexity
- **Time:** O(n).
- **Space:** O(n).
