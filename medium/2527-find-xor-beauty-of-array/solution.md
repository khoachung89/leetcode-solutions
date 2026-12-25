# 2527. Find Xor-Beauty of Array

**Difficulty:** Medium · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-xor-beauty-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every ordered triple of indices `(i, j, k)` compute `(nums[i] | nums[j]) & nums[k]`, then XOR all of those values together. Return the result.

## Idea

There are `n^3` triples, far too many, but XOR cancels equal values in pairs. The expression does not change when `i` and `j` swap, so every triple with `i != j` meets its mirror `(j, i, k)` and the two cancel. Only `i == j` survives, where the value is `nums[i] & nums[k]`. That is symmetric in `i` and `k`, so again only `i == k` survives, leaving `nums[i]` once for every index. The answer is the XOR of the whole array.

## Steps

1. XOR all elements together.
2. Return the result.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
