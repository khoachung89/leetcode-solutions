# 1187. Make Array Strictly Increasing

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/make-array-strictly-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may overwrite elements of the first array with values taken from the second array (each overwrite counts as one operation). Find the fewest operations that make the first array strictly increasing, or `-1` if that cannot be done.

## Idea

Process the first array left to right. The only thing that matters for the future is the value of the last element placed, so keep a map `last value -> fewest operations`. For the next element `a` there are just two useful moves from each state `last`:

- keep `a` if `a > last` (cost unchanged);
- replace it with the **smallest** value of the second array that is greater than `last` (cost + 1). Any larger replacement would only make later steps harder, so the smallest one is always the best choice. Sorting the second array (duplicates removed) lets a binary search find it.

States with the same last value merge by taking the smaller cost, so the map never holds more than `len(arr2) + 1` entries.

## Steps

1. Sort and deduplicate `arr2` into `pool`.
2. Start with the map `{-1: 0}` (everything in range is above -1).
3. For each `a` in `arr1`, build a new map from every `(last, cost)`: add `(a, cost)` when `a > last`, and `(pool[k], cost + 1)` where `k` is the first index with `pool[k] > last`, if such `k` exists. Keep the minimum cost per key.
4. If the new map is empty, return `-1`. Otherwise continue with it.
5. Return the smallest cost in the final map.

## Complexity

- **Time:** O(n * m log m), where `n = len(arr1)` and `m = len(arr2)`: n rounds, each with at most m + 1 states and one binary search per state.
- **Space:** O(m) for the pool and the maps.
