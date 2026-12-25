# 2424. Longest Uploaded Prefix

**Difficulty:** Medium · **Tags:** Hash Table, Binary Search, Union-Find, Design, Binary Indexed Tree, Segment Tree, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/longest-uploaded-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Videos `1..n` are uploaded one at a time in any order, each exactly once. At any moment, report the largest `i` such that videos `1..i` have all been uploaded (0 if video 1 is still missing).

## Idea

The answer never goes down: once `1..i` are all present they stay present. So keep the current answer `prefix` and only ever move it forward.

After marking a video as uploaded, advance `prefix` while video `prefix + 1` is marked. A video that arrives early just sits in the boolean array until the gap before it is filled; then the pointer sweeps over it in the same loop.

Each video is stepped over by the pointer at most once in the whole lifetime of the object, so the total work across all uploads is O(n), even though a single upload can advance the pointer a long way (as when `1` arrives last).

A sentinel slot `n + 1` that is never marked lets the loop stop without a bounds check.

## Steps

1. Constructor: a boolean array of size `n + 2`, all false; `prefix = 0`.
2. `upload(video)`: mark it; while `uploaded[prefix + 1]`, increment `prefix`.
3. `longest()`: return `prefix`.

## Complexity

- **Time:** O(1) amortized per `upload` (O(n) over all uploads), O(1) for `longest`.
- **Space:** O(n) for the array.
