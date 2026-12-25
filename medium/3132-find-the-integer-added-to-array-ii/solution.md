# 3132. Find the Integer Added to Array II

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-integer-added-to-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove two elements from the first array and add the same integer `x` to the rest so that it matches the second array as a multiset. Return the smallest such `x`.

## Idea

After sorting both arrays, the smallest element of the second array must come from one of the three smallest elements of the first, since only two are removed. That leaves three candidates for `x`. For a candidate, the second array shifted back by `x` must be a subsequence of the sorted first array, which a two-pointer scan checks in linear time. Larger starting elements give smaller `x`, so try them first.

## Steps

1. Sort both arrays.
2. For `start` in 2, 1, 0: set `x = b[0] - a[start]`.
3. Walk `a` and advance a pointer in `b` whenever `a[i] + x == b[j]`.
4. If the pointer reaches the end of `b`, return `x`.

## Complexity

- **Time:** O(n log n) for sorting; each check is O(n).
- **Space:** O(n) for the sorted copies.
