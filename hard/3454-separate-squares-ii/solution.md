# 3454. Separate Squares II

**Difficulty:** Hard · **Tags:** Array, Binary Search, Segment Tree, Sweep Line · [Problem on LeetCode](https://leetcode.com/problems/separate-squares-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Squares lie on the plane, possibly overlapping. Find the lowest horizontal line such that the area of the union of the squares above it equals the area of the union below it (overlaps count once).

## Idea

Sweep upward over `y`. Between two consecutive edge heights the set of squares crossing the sweep line does not change, so the union is a horizontal strip whose cross-section has a fixed covered width. A segment tree over the compressed `x` coordinates keeps that covered width under "add interval" / "remove interval" updates (the classic rectangle-union structure: a node with a positive cover count is fully covered, otherwise its width is the sum of its children).

The sweep produces strips `(bottom, height, width)` whose areas add up to the union area `T`. Walk the strips again, accumulating area; the strip where the running total first reaches `T / 2` contains the answer, and inside it the area grows linearly, so `y = bottom + (T/2 - acc) / width`. Skipping strips of width 0 makes the result the lowest valid line.

## Steps

1. Collect and sort all `x` and `x + l`; map each to its index.
2. Make two events per square: `(y, +1, x-range)` and `(y + l, -1, x-range)`; sort by `y`.
3. Sweep: before applying events at a new height, record the strip since the previous height with the current covered width `length[root]`, and add its area to `T`.
4. Walk the strips with a running area `acc`; in the first strip with positive width where `acc + width * height >= T / 2`, return `bottom + (T/2 - acc) / width`.

## Complexity

- **Time:** O(n log n) for sorting and the segment-tree updates.
- **Space:** O(n).

Coordinates reach `2 · 10^9` and areas far more, so C# keeps widths in `long` and areas in `double`.
