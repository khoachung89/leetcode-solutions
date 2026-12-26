# 852. Peak Index in a Mountain Array

**Difficulty:** Medium · **Tags:** Array, Binary Search, Ternary Search · [Problem on LeetCode](https://leetcode.com/problems/peak-index-in-a-mountain-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array strictly increases up to one peak and then strictly decreases. Return the index of the peak in logarithmic time.

## Idea

Look at any position `mid` and its right neighbour. If `arr[mid] < arr[mid + 1]` we are on the rising slope, so the peak is strictly to the right. Otherwise we are on the falling slope or at the peak itself, so the peak is at `mid` or to its left. This yes/no test is monotone along the array (false … false, then true … true for "is descending here"), which is exactly what binary search needs: find the first index where the next step goes down.

## Steps

1. Set `lo = 0`, `hi = n - 1`.
2. While `lo < hi`: take `mid`; if `arr[mid] < arr[mid + 1]`, set `lo = mid + 1`, else `hi = mid`.
3. Return `lo`.

`mid + 1` is always in range because `mid < hi` while the loop runs.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
