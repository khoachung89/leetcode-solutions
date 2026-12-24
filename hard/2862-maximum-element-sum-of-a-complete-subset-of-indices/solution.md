# 2862. Maximum Element-Sum of a Complete Subset of Indices

**Difficulty:** Hard · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Indices are counted from 1. A set of indices is "complete" when the product of any two of them is a perfect square. Find the largest sum of `nums` over a complete set of indices.

## Idea

Write every index as `s · j²` where `s` is square-free (no prime appears twice in it). The product of two indices is a square exactly when their square-free parts are equal, because the square factors never matter and two different square-free numbers always leave some prime with an odd exponent. So the complete sets are the subsets of a group `{s, 4s, 9s, 16s, ...}`, and since all values are positive the best set is a whole group.

We do not even need to know which `s` are square-free: for a non-square-free `s = t · m²` the walk `s · j²` only visits a subset of `t`'s group, so it can never beat the true maximum. Looping `s` from 1 to `n` and summing `nums[s·j² - 1]` while `s·j² <= n` is enough.

## Steps

1. For each `s` in `1..n`, add `nums[s·j² - 1]` for `j = 1, 2, ...` while `s·j² <= n`.
2. Return the largest of these sums.

The sum can exceed 32 bits (up to about 10^13), so C# returns `long`.

## Complexity

- **Time:** O(n): the inner loop runs about `sqrt(n/s)` times, and summing that over `s` gives about `2n`.
- **Space:** O(1).
