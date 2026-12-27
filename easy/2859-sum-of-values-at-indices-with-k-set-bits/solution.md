# 2859. Sum of Values at Indices With K Set Bits

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the elements whose **index** (not value) has exactly `k` ones in its binary form.

## Idea

Just count the set bits of each index. The classic trick `v &= v - 1` clears the lowest set bit, so the loop runs once per set bit; languages also offer a built-in popcount (`BitOperations.PopCount` in C#).

## Steps

1. For each index `i`, compute the number of ones in `i`.
2. If it equals `k`, add `nums[i]` to the total.

## Complexity

- **Time:** O(n log n) in the worst case (O(n) with a hardware popcount).
- **Space:** O(1).
