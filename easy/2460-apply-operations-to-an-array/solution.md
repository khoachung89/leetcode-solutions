# 2460. Apply Operations to an Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk the array from left to right; whenever an element equals its right neighbour, double it and set the neighbour to 0. The steps run one after another on the array as it changes. Afterwards, push all zeros to the end while keeping the non-zero values in order, and return the result.

## Idea

This is a plain simulation in two passes. The first pass must be done in place and left to right, because a pair that was merged changes what the next comparison sees (a zeroed neighbour can match a following zero, which changes nothing, while `[2, 2, 2]` becomes `[4, 0, 2]`, not `[4, 4, 0]`). The second pass is the stable "move zeroes" compaction with a write pointer.

## Steps

1. Copy the array. For `i` from 0 to `n - 2`: if `a[i] == a[i + 1]`, set `a[i] *= 2` and `a[i + 1] = 0`.
2. Write every non-zero value, in order, to the front of a result array filled with zeros.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the result (O(1) extra if done in place).
