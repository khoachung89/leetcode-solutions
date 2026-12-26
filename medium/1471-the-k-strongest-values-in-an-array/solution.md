# 1471. The k Strongest Values in an Array

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/the-k-strongest-values-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Let `m` be the median of the array, defined as the element at index `(n - 1) / 2` after sorting. A value is stronger than another if it lies farther from `m`, or equally far but is larger. Return the `k` strongest values in any order.

## Idea

After sorting, distance from `m` grows as we move outward from the median, so the strongest remaining value is always at one of the two ends of the part not yet taken. Two pointers at the ends pick the stronger one each time. When the distances tie, the right end holds the larger value, so it wins.

## Steps

1. Sort a copy of the array and read `m = sorted[(n - 1) / 2]`.
2. Set `i = 0`, `j = n - 1`.
3. Repeat `k` times: if `m - sorted[i] > sorted[j] - m`, take `sorted[i]` and move `i` right; otherwise take `sorted[j]` and move `j` left.
4. Return the taken values.

## Complexity

- **Time:** O(n log n) for the sort; the selection is O(k).
- **Space:** O(n) for the sorted copy.
