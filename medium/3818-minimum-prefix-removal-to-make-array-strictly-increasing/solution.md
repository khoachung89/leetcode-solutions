# 3818. Minimum Prefix Removal to Make Array Strictly Increasing

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove the shortest possible prefix (possibly nothing) so that what remains of the array is strictly increasing, and return that prefix's length.

## Idea

Whatever remains is a suffix, so the question is really: where does the longest strictly increasing suffix start? Any suffix of a strictly increasing suffix is also strictly increasing, so the longest one is found by walking left from the end while each element is smaller than the one after it. The index where the walk stops is both the start of that suffix and the number of removed elements.

## Steps

1. Set `i = n - 1` (a single element is always strictly increasing).
2. While `i > 0` and `nums[i - 1] < nums[i]`, decrease `i`.
3. Return `i`.

Equal neighbours stop the walk, because "strictly" rules out repeats.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
