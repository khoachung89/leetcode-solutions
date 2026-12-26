# 1802. Maximum Value at a Given Index in a Bounded Array

**Difficulty:** Medium · **Tags:** Math, Binary Search, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an array of `n` positive integers whose neighbours differ by at most 1 and whose total stays within `maxSum`. Make the value at position `index` as large as possible and return that value.

## Idea

Fix the peak value `v` at `index`. The cheapest array around it falls by exactly 1 per step on each side until it hits 1, then stays at 1. That minimum total grows with `v`, so "can the peak be `v`?" is monotone: binary search on `v`. Each side's sum is an arithmetic series (plus a run of ones), computed in O(1).

## Steps

1. `side(v, cnt)`: the sum of `cnt` cells beside a peak `v`. If `v - 1 >= cnt`, the cells are `v-1, v-2, ..., v-cnt`, summing to `(v-1 + v-cnt) * cnt / 2`. Otherwise they are `v-1, ..., 1` (sum `(v-1)v/2`) followed by `cnt - (v-1)` ones.
2. Binary search `v` in `[1, maxSum]` for the largest value with `v + side(v, index) + side(v, n-index-1) <= maxSum`.
3. Return it.

## Complexity

- **Time:** O(log maxSum).
- **Space:** O(1). Sums can reach about 10^18, so use 64-bit integers (C# `long`); in JavaScript any sum large enough to lose precision is far above `maxSum`, so the comparison is still right.
