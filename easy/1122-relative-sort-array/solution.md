# 1122. Relative Sort Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Counting Sort, Quicksort, Bubble Sort · [Problem on LeetCode](https://leetcode.com/problems/relative-sort-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder the first array so that values that appear in the second array come first, in the second array's order (with all their copies together), followed by the remaining values in ascending order.

## Idea

Values are small (0 to 1000), so **counting sort** fits: count how often each value appears in `arr1`. Then emit each value of `arr2` as many times as it was counted and clear its count; finally sweep the count array from 0 upward to emit the leftovers already in ascending order.

Without the small range, a comparison sort with the key `(rank in arr2, value)`, where values missing from `arr2` get rank `len(arr2)`, does the same in O(n log n).

## Steps

1. `count[v]` = occurrences of `v` in `arr1`.
2. For each `x` in `arr2`: output `x` `count[x]` times, then set `count[x] = 0`.
3. For `v = 0..1000`: output `v` `count[v]` times.

## Complexity

- **Time:** O(n + m + R) with R = 1001 possible values.
- **Space:** O(R) for the counts (plus the output).
