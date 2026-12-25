# 2740. Find the Value of the Partition

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-value-of-the-partition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array into two non-empty groups so that `|max(group 1) - min(group 2)|` is as small as possible, and return that smallest value.

## Idea

In sorted order, cutting between positions `i` and `i + 1` (first group = everything up to `i`) gives exactly `sorted[i + 1] - sorted[i]`. And no split can beat the smallest gap between neighbours: for any split, the maximum of one group and the minimum of the other are two different elements, and the distance between any two different elements is at least the smallest neighbouring gap. So the answer is the minimum difference between adjacent values after sorting.

## Steps

1. Sort a copy of the array.
2. Return the minimum of `sorted[i + 1] - sorted[i]`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place is allowed).
