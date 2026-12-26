# 2270. Number of Ways to Split Array

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-split-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the cut positions that split the array into a non-empty left part and a non-empty right part where the left sum is at least the right sum.

## Idea

If we know the total, the right sum at any cut is simply `total - left`. So one pass that grows the left prefix sum lets us test each cut in O(1). The only traps are stopping one element early (the right side must not be empty) and using 64-bit sums, since up to 10^5 values of magnitude 10^5 overflow 32 bits.

## Steps

1. Compute `total`.
2. Walk `i` from 0 to `n - 2`, adding `nums[i]` to `left`.
3. Count the cut when `left >= total - left`.
4. Return the count.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
