# 3346. Maximum Frequency of an Element After Performing Operations I

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may pick up to `numOperations` distinct indices and add to each any integer in `[-k, k]`. Find the highest number of equal elements you can end up with.

## Idea

Fix a target `x`. Elements already equal to `x` cost nothing; any other element within distance `k` of `x` can be moved onto it with one operation. So the frequency is `min(reach(x), same(x) + numOperations)`, where `reach(x)` counts elements in `[x - k, x + k]`.

Only two kinds of target need checking:

- **`x` is a value of the array.** Then `same(x)` may be positive. After sorting, `reach(x)` comes from two binary searches.
- **`x` is anything else.** Then `same(x) = 0` and the frequency is `min(reach(x), numOperations)`. The best `reach` over all `x` is the most elements fitting in a window of width `2k`, found with a sliding window.

Values here are small enough to try every target in a range, but the method below also handles part II, where values reach 10^9.

## Steps

1. Sort the array.
2. For each distinct value `v` with `f` copies: `reach = upper(v + k) - lower(v - k)`; update the answer with `min(reach, f + numOperations)`.
3. Slide a window over the sorted array keeping `a[right] - a[left] <= 2k`; update the answer with `min(window size, numOperations)`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copy.
