# 218. The Skyline Problem

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree, Sweep Line, Sorting, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/the-skyline-problem/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each building is a rectangle `[left, right, height]` standing on the ground. Return the outline of their union as a list of key points `[x, height]`: the x-coordinates (in increasing order) where the outline's height changes, and the new height there. Consecutive points never repeat a height.

## Idea

A skyline is a step function, and the skyline of a union is the pointwise maximum of the parts. That suggests merge sort: the skyline of one building is just two points, and two skylines can be merged in linear time by walking their key points in x order, tracking the current height of each, and emitting `max(heightA, heightB)` whenever it changes. Splitting the buildings in halves and merging bottom-up gives O(n log n).

When both skylines have a point at the same x, both heights must be updated before taking the maximum; otherwise a spurious intermediate point appears.

## Steps

1. `build(lo, hi)`: for a single building return `[[left, height], [right, 0]]`; otherwise merge `build(lo, mid)` and `build(mid + 1, hi)`.
2. `merge(a, b)`: keep indices `i, j` and current heights `ha, hb` (both start at 0).
3. Take the smaller next x; update `ha` if `a` has a point there and `hb` if `b` has one (both when tied), advancing those indices.
4. Let `h = max(ha, hb)`; append `[x, h]` only if `h` differs from the last appended height.
5. Return `build(0, n - 1)`.

A sweep line with a max-heap of active heights is the other common solution; divide and conquer needs no heap, so it reads the same in every language here.

## Complexity

- **Time:** O(n log n): log n levels of merging, each linear in the number of key points.
- **Space:** O(n) for the skylines being merged, plus O(log n) recursion.
