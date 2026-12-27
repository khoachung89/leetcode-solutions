# 1920. Build Array from Permutation

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/build-array-from-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given a permutation of `0 .. n-1`, produce the array whose entry `i` is the value found by following `nums` twice from `i`, that is `nums[nums[i]]`.

## Idea
A fresh output array makes this a one-liner. To do it in place with O(1) extra space, store two numbers per slot: since every value is below `n`, the slot can hold `old + n * new`. `slot % n` still gives the old value for later lookups, and `slot / n` gives the new one at the end.

## Steps
1. For each `i`, read the old value of `nums[nums[i]]` as `nums[nums[i]] % n` and add `n` times it to `nums[i]`.
2. For each `i`, divide `nums[i]` by `n` (integer division) to keep only the new value.
3. Return `nums`.

The largest packed value is below `n * n`, which is tiny for the allowed `n`, so there is no overflow.

## Complexity
- **Time:** O(n), two passes.
- **Space:** O(1) extra.
