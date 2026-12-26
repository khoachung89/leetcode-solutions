# 973. K Closest Points to Origin

**Difficulty:** Medium · **Tags:** Array, Math, Divide and Conquer, Geometry, Sorting, Heap (Priority Queue), Quickselect, K-D Tree · [Problem on LeetCode](https://leetcode.com/problems/k-closest-points-to-origin/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of points in the plane and a number `k`, return the `k` points nearest to `(0, 0)` by Euclidean distance. The answer may be listed in any order, and the input guarantees it is unique.

## Idea

Only the comparison of distances matters, so the square root can be dropped: compare `x² + y²`. We do not need the `k` points in sorted order, only the set of the `k` smallest, which is exactly what quickselect gives. Partition around a random pivot (Lomuto scheme): everything closer than the pivot moves to the left, the pivot lands at its final rank `store`. If `store == k - 1` the first `k` slots hold the answer; otherwise keep partitioning only the side that contains rank `k - 1`.

Sorting (O(n log n)) or a max-heap of size `k` (O(n log k)) also work; quickselect is O(n) on average.

## Steps

1. Copy the points (so the caller's array is not reordered).
2. Set `lo = 0`, `hi = n - 1`. While `lo < hi`:
   1. Swap a random element to `hi` and use its squared distance as the pivot.
   2. Move every element with a smaller distance to the front of `[lo, hi)`; place the pivot right after them at `store`.
   3. Stop if `store == k - 1`; else continue on `[store + 1, hi]` or `[lo, store - 1]`.
3. Return the first `k` points.

## Complexity

- **Time:** O(n) on average (each round works on a part that shrinks geometrically), O(n²) in the unlikely worst case.
- **Space:** O(n) for the copy (O(1) extra if the input may be reordered).
