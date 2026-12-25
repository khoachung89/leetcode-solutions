# 3804. Number of Centered Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-centered-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the non-empty subarrays whose sum is equal to at least one of the values inside that same subarray.

## Idea

The array is short (a few hundred items), so the roughly n²/2 subarrays can all be checked, as long as each check is O(1). Fix the left end `i` and extend the right end `j` one step at a time: the sum grows by `nums[j]`, and the set of values in the window grows by `nums[j]`. Asking "is the current sum one of the values?" is then one hash-set lookup.

Recomputing the sum or rescanning the window for every pair would cost O(n³); carrying both along with `j` keeps it at O(n²).

## Steps

1. For each start `i`, reset an empty set `values` and `total = 0`.
2. For `j` from `i` to the end: add `nums[j]` to `values` and to `total`.
3. If `total` is in `values`, count this subarray.
4. Return the count.

Every single-element subarray counts, since its sum is its only value.

## Complexity

- **Time:** O(n²) with O(1) average set operations.
- **Space:** O(n) for the set of one start.
