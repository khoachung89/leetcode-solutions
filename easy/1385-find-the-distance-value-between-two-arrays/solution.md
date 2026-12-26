# 1385. Find the Distance Value Between Two Arrays

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-distance-value-between-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the elements of `arr1` that are farther than `d` from every element of `arr2`.

## Idea

An element `x` is spoiled exactly when some element of `arr2` lies in the interval `[x - d, x + d]`. After sorting `arr2`, a single lower-bound search finds the first value `>= x - d`; `x` counts if that value does not exist or is greater than `x + d`.

## Steps

1. Sort a copy of `arr2`.
2. For each `x` in `arr1`, binary-search the first index with value `>= x - d`.
3. If the index is past the end or that value is `> x + d`, count `x`.

## Complexity

- **Time:** O((n + m) log m) for the sort and the searches.
- **Space:** O(m) for the sorted copy.
