# 658. Find K Closest Elements

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sliding Window, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/find-k-closest-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a sorted array, return the `k` values nearest to `x`, in ascending order. On a tie in distance the smaller value wins.

## Idea

The answer is always a contiguous window of length `k` in the sorted array, so we only need its start `lo` in `[0, n - k]`.

Compare a candidate start `mid` with the window shifted by one: the window `[mid, mid + k - 1]` versus `[mid + 1, mid + k]`. They differ only in `arr[mid]` versus `arr[mid + k]`. If `x - arr[mid] > arr[mid + k] - x`, the left end is strictly worse, so the best start is to the right of `mid`. Otherwise (including ties, which favour the smaller value) a start at `mid` or further left is at least as good.

This test is monotone in `mid` (true for small `mid`, false from some point on), so binary search finds the first start where it is false. Writing the test without `abs` handles the cases where `x` lies outside the window correctly.

## Steps

1. `lo = 0`, `hi = n - k`.
2. While `lo < hi`: take `mid`; if `x - arr[mid] > arr[mid + k] - x`, set `lo = mid + 1`, else `hi = mid`.
3. Return `arr[lo .. lo + k - 1]`.

## Complexity

- **Time:** O(log(n - k) + k), the search plus copying the answer.
- **Space:** O(1) besides the output.
