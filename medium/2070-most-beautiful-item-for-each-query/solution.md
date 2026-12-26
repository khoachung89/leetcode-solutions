# 2070. Most Beautiful Item for Each Query

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/most-beautiful-item-for-each-query/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Items have a price and a beauty. For each query budget, report the largest beauty among items whose price fits the budget, or 0 if none fits.

## Idea

Sort the items by price. The items affordable for a budget are then always a prefix of the sorted list, so precompute the running maximum of beauty along that order. A query becomes: find how long the affordable prefix is (binary search for the first price above the budget) and read the running maximum at its end.

## Steps

1. Sort items by price.
2. Build `best[i]`, the maximum beauty among the first `i + 1` items.
3. For each query `q`, find `k`, the number of items with price `<= q` (upper bound).
4. Answer `best[k - 1]`, or 0 when `k = 0`.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n) for the sorted items and prefix maxima.
