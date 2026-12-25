# 2856. Minimum Array Length After Pair Removals

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-array-length-after-pair-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is sorted. Any number of times we may delete two elements whose values differ (the smaller one comes first in a sorted array). Find the shortest length we can end with.

## Idea

Only equal values can never be removed together, so the whole question is how dominant the most frequent value is. Let `m` be its count and `n` the length.

- If `2m > n`, the other `n - m` elements are too few: each removal must use one copy of the majority value, so at best `n - m` copies disappear with all the others and `m - (n - m) = 2m - n` copies remain.
- Otherwise we can always pair elements with different values (pair index `i` with index `i + n/2` of the sorted array: no value fills half the array, so the two differ). Everything vanishes when `n` is even, and one element stays when `n` is odd.

## Steps

1. Count the frequency of each value and take the largest count `m`.
2. If `2m > n` return `2m - n`, else return `n % 2`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts (a run-length scan of the sorted array would make it O(1)).
