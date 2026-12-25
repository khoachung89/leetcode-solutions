# 2808. Minimum Seconds to Equalize a Circular Array

**Difficulty:** Medium · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a circle. Every second, all cells change at once, each one taking its own value or the value of either neighbour. Find the fewest seconds needed until every cell holds the same value.

## Idea

Fix the value `v` that will win. Every copy of `v` spreads one step left and right per second, so a run of `g` other cells sitting between two consecutive copies is filled from both ends and takes `ceil(g / 2)` seconds. The time for `v` is set by its widest such run, counting the run that wraps from the last copy around to the first. Try every distinct value and keep the smallest time. Recording, per value, its first index, last index and widest inner gap needs one pass.

## Steps

1. Scan the array; for each value remember its first and last index and the widest gap `i - previous - 1` between consecutive copies.
2. For each value, also consider the wrap-around gap `n - last + first - 1`.
3. The value's time is `(widestGap + 1) / 2` (integer division); return the minimum over values.

## Complexity

- **Time:** O(n), one scan plus one pass over distinct values.
- **Space:** O(n) for the hash maps.
