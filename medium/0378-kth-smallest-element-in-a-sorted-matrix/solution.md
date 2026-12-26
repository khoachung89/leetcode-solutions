# 378. Kth Smallest Element in a Sorted Matrix

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an `n x n` matrix whose rows and columns are each sorted ascending, return the `k`-th smallest entry in the fully sorted order (duplicates count separately). The goal is to beat O(n²) memory.

## Idea

Instead of searching over positions, search over **values**. For a candidate value `v`, let `count(v)` be the number of entries `<= v`. This count only grows as `v` grows, so we can binary-search for the smallest `v` with `count(v) >= k`. That `v` is always an actual entry: if it were not, `v - 1` would have the same count and be smaller.

`count(v)` takes O(n) thanks to the sorted rows and columns: start at the bottom-left corner. If the entry is `<= v`, every entry above it in that column is too, so add `row + 1` and step right; otherwise step up. The walk makes at most `2n` moves.

A min-heap that pops `k` times also works (O(k log n)), but the value search uses O(1) extra space.

## Steps

1. Set `lo` to the top-left value and `hi` to the bottom-right value.
2. While `lo < hi`: take `mid`; if `count(mid) >= k`, set `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

Values range over about ±10^9, so C# keeps `lo`, `hi` and `mid` in `long` to avoid overflow.

## Complexity

- **Time:** O(n · log(max - min)), about 32 counting passes of O(n).
- **Space:** O(1).
