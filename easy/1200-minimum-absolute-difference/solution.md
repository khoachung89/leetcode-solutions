# 1200. Minimum Absolute Difference

**Difficulty:** Easy · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array holds distinct integers. Return, in ascending order, every pair `[a, b]` with `a < b` whose difference is the smallest difference found between any two elements.

## Idea

After sorting, the closest pair of numbers must be neighbours: anything between them would be even closer to one of them. So one scan over adjacent gaps finds the smallest gap, and a second scan collects the neighbouring pairs with that gap, already in ascending order.

## Steps

1. Sort a copy of the array.
2. Find the minimum of `a[i + 1] - a[i]` over all neighbours.
3. Collect `[a[i], a[i + 1]]` for every neighbour pair with that gap.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy and the result.
