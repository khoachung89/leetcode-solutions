# 3011. Find if Array Can Be Sorted

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-if-array-can-be-sorted/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may swap two neighbours only if they have the same number of set bits. Decide whether the array can be sorted.

## Idea

Neighbours with equal bit counts can be swapped freely, so every maximal run of consecutive elements with the same bit count can be rearranged into any order, but no element can ever leave its run (crossing into a neighbouring run would need a swap between different bit counts). The array can be sorted exactly when, after sorting each run internally, the whole array is sorted, that is, when the largest value of each run is not bigger than the smallest value of the next run.

## Steps

1. Walk the runs of equal popcount, tracking each run's minimum and maximum.
2. If a run's minimum is smaller than the previous run's maximum, return false.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
