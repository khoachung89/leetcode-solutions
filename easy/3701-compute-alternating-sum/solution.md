# 3701. Compute Alternating Sum

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/compute-alternating-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add the elements at even indexes and subtract the elements at odd indexes, then return the result.

## Idea

The sign of each element depends only on the parity of its index, so one pass with `+x` for even `i` and `-x` for odd `i` is enough.

## Steps

1. `total = 0`.
2. For each index `i`, add `nums[i]` if `i` is even, otherwise subtract it.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
