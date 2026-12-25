# 2779. Maximum Beauty of an Array After Applying Operation

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element may be replaced, at most once, by any value within distance `k` of it. After the replacements, the beauty is the length of the longest subsequence of equal values. Return the largest possible beauty.

## Idea

Element `x` can become any value in `[x - k, x + k]`. A group of elements can all become one common value exactly when their intervals share a point, which for equal-length intervals means `max - min <= 2k`. Order does not matter for a subsequence, so sort the values; the best group is then a contiguous window of the sorted array whose ends differ by at most `2k`, found with a sliding window.

## Steps

1. Sort a copy of `nums`.
2. Move `right` across the sorted values; while `values[right] - values[left] > 2k`, advance `left`.
3. Track the largest `right - left + 1`.

## Complexity

- **Time:** O(n log n) for sorting; the window itself is O(n).
- **Space:** O(n) for the sorted copy.
